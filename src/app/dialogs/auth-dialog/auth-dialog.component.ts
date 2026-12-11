import {
  Component,
  computed,
  ElementRef,
  inject,
  OnInit,
  signal,
  viewChild,
  model,
} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';

import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import {
  ExtenderPluginManager,
  type AuthSlotData,
  type AuthSlotMode,
  type ExtenderSlotEvent,
  type SsoPopupMessage,
} from '@kompakkt/plugins/extender';
import { FluentPipe } from 'src/app/pipes/fluent.pipe';
import { OutlinedInputComponent } from '../../components/outlined-input/outlined-input.component';
import { ExtenderSlotDirective } from '../../directives/extender-slot.directive';
import { form, FormField, required, submit } from '@angular/forms/signals';
import { of } from 'rxjs';
import { CombinedFormErrorsComponent } from '../../components/combined-form-errors/combined-form-errors.component';
import { ForgotUsernameDialogComponent } from '../forgot-username-dialog/forgot-username-dialog.component';
import { ForgotPasswordDialogComponent } from '../forgot-password-dialog/forgot-password-dialog.component';
import { RegisterDialogComponent } from '../register-dialog/register-dialog.component';
import { AccountService } from 'src/app/services/account.service';

export type AuthDialogData = {
  concern?: string;
  concernArgs?: Record<string, unknown>;
  username?: string;
  mode?: AuthSlotMode;
  strategy?: string;
};

export type AuthDialogCredentials = {
  username: string;
  password: string;
};

export type AuthDialogResult = AuthDialogCredentials | { ssoReauth: true };

@Component({
  selector: 'app-auth-dialog',
  templateUrl: './auth-dialog.component.html',
  styleUrls: ['./auth-dialog.component.scss'],
  imports: [
    FormField,
    MatFormFieldModule,
    MatInputModule,
    MatDividerModule,
    MatButtonModule,
    FluentPipe,
    MatIconModule,
    OutlinedInputComponent,
    CombinedFormErrorsComponent,
    ExtenderSlotDirective,
  ],
})
export class AuthDialogComponent implements OnInit {
  dialogRef = inject(MatDialogRef<AuthDialogComponent>);
  account = inject(AccountService);
  #dialog = inject(MatDialog);

  hasAuthMethods = signal(false);

  data = inject<AuthDialogData>(MAT_DIALOG_DATA);
  concern = computed(() => this.data?.concern ?? '');
  concernArgs = computed(() => this.data?.concernArgs ?? {});

  readonly isReauth = this.data?.mode === 'reauth';
  readonly showPasswordForm =
    !this.isReauth || !this.data?.strategy || this.data.strategy === 'local';
  readonly authSlotData = of<AuthSlotData | undefined>(
    this.isReauth ? { mode: 'reauth', strategy: this.data?.strategy } : undefined,
  );

  authModel = model<AuthDialogCredentials>({ username: '', password: '' });
  authForm = form(this.authModel, path => {
    required(path.username, { message: 'k_auth-dialog-username-required' });
    required(path.password, { message: 'k_auth-dialog-password-required' });
  });

  async trySubmit() {
    this.dialogRef.disableClose = true;
    const result = await submit(this.authForm, async field => {
      const userdata = await this.account.loginOrFetch(field().value());
      if (userdata) return;
      return { kind: 'serverError', message: 'k_auth-dialog-error-invalid-credentials' };
    });
    this.dialogRef.disableClose = false;

    if (result) {
      this.dialogRef.close(this.authForm().value());
    }
  }

  async onSlotEvent(slotEvent: ExtenderSlotEvent) {
    const { event } = slotEvent;
    if (event.type === 'sso-login-failure') {
      console.warn('SSO authentication did not complete:', event.detail);
      return;
    }
    if (event.type !== 'sso-login-success') return;

    const detail = event.detail as SsoPopupMessage | undefined;
    if (!detail || detail.status !== 'success' || typeof detail.jwt !== 'string') return;

    localStorage.setItem('jwt', detail.jwt);
    const userdata = await this.account.loginOrFetch();
    if (!userdata) return;

    this.dialogRef.close({ ssoReauth: true });
  }

  public openForgotUsernameDialog() {
    this.#dialog.open(ForgotUsernameDialogComponent);
    this.dialogRef.close(false);
  }

  public openForgotPasswordDialog() {
    this.#dialog.open(ForgotPasswordDialogComponent);
    this.dialogRef.close(false);
  }

  public openRegistrationDialog() {
    this.#dialog.open(RegisterDialogComponent);
    this.dialogRef.close(false);
  }

  authMethodsSlotRef = viewChild<ElementRef<HTMLElement>>('authMethodsSlot');
  ngOnInit() {
    if (this.data?.username) this.authForm.username().value.set(this.data.username);

    this.hasAuthMethods.set(ExtenderPluginManager.hasComponentsForSlot('auth-method'));
    console.log('AuthDialogComponent', {
      hasAuthMethods: this.hasAuthMethods(),
      elementRef: this.authMethodsSlotRef(),
    });
  }
}
