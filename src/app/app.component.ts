import {
  AfterViewInit,
  Component,
  effect,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { firstValueFrom } from 'rxjs';
import { MatDialogRef } from '@angular/material/dialog';
import { RouterOutlet } from '@angular/router';
import { CustomBrandingPlugin } from '@kompakkt/plugins/custom-branding';
import { UserFlag } from '@kompakkt/common';
import { FooterComponent } from './components/navigation/footer/footer.component';
import { NavbarComponent } from './components/navigation/navbar/navbar.component';
import { SidenavContainerComponent } from './components/sidenav-container/sidenav-container.component';
import { NotificationAreaComponent } from './components/notification-area/notification-area.component';
import { environment } from 'src/environment';
import { MatButtonModule } from '@angular/material/button';
import { AccountService } from './services/account.service';
import { DialogHelperService } from './services/dialog-helper.service';
import { SnackbarService } from './services/snackbar.service';
import { QueryActionService } from './services/query-action.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [
    MatSidenavModule,
    MatButtonModule,
    NavbarComponent,
    RouterOutlet,
    FooterComponent,
    SidenavContainerComponent,
    NotificationAreaComponent,
  ],
  host: {
    '[style.--navbar-height]': 'contentHeights().navbar',
    '[style.--footer-height]': 'contentHeights().footer',
    '[style.--brand-color]': 'customPrimaryColor()',
  },
})
export class AppComponent implements AfterViewInit {
  #account = inject(AccountService);
  #snackbar = inject(SnackbarService);
  #queryAction = inject(QueryActionService);
  #dialogHelper = inject(DialogHelperService);
  #customBrandingPlugin = inject<CustomBrandingPlugin>(CustomBrandingPlugin.providerToken, {
    optional: true,
  });
  customPrimaryColor = signal('var(--brand-color);');

  navbar = viewChild.required<ElementRef, ElementRef>('navbar', { read: ElementRef });
  footer = viewChild.required<ElementRef, ElementRef>('footer', { read: ElementRef });
  contentHeights = signal({ navbar: '67px', footer: '48px' });

  showDevInstanceWarning = signal(
    'isDevelopmentInstance' in environment && !!environment.isDevelopmentInstance,
  );

  #onboardingDialogRef = signal<MatDialogRef<unknown> | undefined>(undefined);
  #onboardingReopenNonce = signal(0);

  constructor() {
    effect(() => {
      const user = this.#account.user();
      this.#onboardingReopenNonce();
      if (!user || !user.flags?.includes(UserFlag.needsOnboarding)) return;
      if (this.#onboardingDialogRef()) return;

      const ref = this.#dialogHelper.openOnboardingDialog();
      this.#onboardingDialogRef.set(ref);
      void firstValueFrom(ref.afterClosed()).then(() => {
        this.#onboardingDialogRef.set(undefined);
        this.#onboardingReopenNonce.update(n => n + 1);
      });
    });

    effect(() => {
      const settings = this.#customBrandingPlugin?.settings();
      if (settings?.customBrandColors)
        this.customPrimaryColor.set(settings.customBrandColors.primary);
    });
  }

  ngAfterViewInit() {
    const createObserver = (element: HTMLElement, property: 'navbar' | 'footer') => {
      const observer = new ResizeObserver(entries => {
        for (const entry of entries) {
          const height = entry.contentRect.height;
          this.contentHeights.update(h => ({
            ...h,
            [property]: `${height}px`,
          }));
        }
      });
      observer.observe(element);
      return observer;
    };

    createObserver(this.navbar().nativeElement, 'navbar');
    createObserver(this.footer().nativeElement, 'footer');

    this.#account.loginOrFetch().catch(err => {
      console.warn('No user', err);
    });

    console.info = (...args: Parameters<typeof console.info>) => {
      this.#snackbar.showInfo(args[0]);
    };

    this.#queryAction.evaluateAction();
  }
}
