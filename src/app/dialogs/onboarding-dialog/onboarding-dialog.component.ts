import { Component, inject, model, signal } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FluentPipe } from 'src/app/pipes/fluent.pipe';
import { OutlinedInputComponent } from '../../components/outlined-input/outlined-input.component';
import { CombinedFormErrorsComponent } from '../../components/combined-form-errors/combined-form-errors.component';
import { AccountService } from 'src/app/services/account.service';
import { BackendService } from 'src/app/services/backend.service';
import { form, FormField, required, submit } from '@angular/forms/signals';

@Component({
  selector: 'app-onboarding-dialog',
  templateUrl: './onboarding-dialog.component.html',
  styleUrls: ['./onboarding-dialog.component.scss'],
  imports: [
    FormField,
    OutlinedInputComponent,
    CombinedFormErrorsComponent,
    MatButtonModule,
    MatCheckboxModule,
    FluentPipe,
  ],
})
export class OnboardingDialogComponent {
  #backend = inject(BackendService);
  #account = inject(AccountService);
  dialogRef = inject<MatDialogRef<OnboardingDialogComponent, boolean>>(MatDialogRef);

  completed = signal(false);
  confirmed = signal(false);

  model = model({ prename: '', surname: '' });
  form = form(this.model, path => {
    required(path.prename, { message: 'k_onboarding-dialog-prename-required' });
    required(path.surname, { message: 'k_onboarding-dialog-surname-required' });
  });

  async trySubmit() {
    this.dialogRef.disableClose = true;
    const result = await submit(this.form, async field => {
      const { prename, surname } = field().value();
      try {
        await this.#backend.completeOnboarding(prename, surname);
      } catch (error) {
        console.warn('Onboarding failed', error);
        return {
          kind: 'serverError',
          message: 'k_onboarding-dialog-error-submit',
        };
      }
      return undefined;
    });

    if (!result) {
      this.dialogRef.disableClose = false;
      return;
    }

    const userdata = await this.#account.loginOrFetch().catch(() => undefined);
    if (!userdata) {
      this.dialogRef.disableClose = false;
      return;
    }

    this.completed.set(true);
    this.dialogRef.disableClose = false;
  }

  close() {
    this.dialogRef.close(true);
  }
}
