import { Component, computed, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CustomBrandingPlugin } from '@kompakkt/plugins/custom-branding';
import { IsCompilationPipe } from 'src/app/pipes/is-compilation.pipe';
import { IsEntityPipe } from 'src/app/pipes/is-entity.pipe';
import { TruncatePipe } from 'src/app/pipes/truncate.pipe';
import { SidenavService } from 'src/app/services/sidenav.service';
import {
  ICompilation,
  IEntity,
  ProfileMemberRole,
  isCompilation,
  isEntity,
} from '@kompakkt/common';
import { FluentPipe } from 'src/app/pipes/fluent.pipe';
import { SidenavListComponent } from '../sidenav-list/sidenav-list.component';
import { MatDividerModule } from '@angular/material/divider';
import { AccountService } from 'src/app/services/account.service';
import { DialogHelperService } from 'src/app/services/dialog-helper.service';
import { SelectHistoryService } from 'src/app/services/select-history.service';
import { ProfileDropdownComponent } from './profile-dropdown.component';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  imports: [
    MatToolbarModule,
    MatDividerModule,
    RouterLink,
    RouterLinkActive,
    MatButtonModule,
    MatIconModule,
    FluentPipe,
    MatTooltipModule,
    MatMenuModule,
    IsEntityPipe,
    IsCompilationPipe,
    TruncatePipe,
    ProfileDropdownComponent,
  ],
})
export class NavbarComponent {
  account = inject(AccountService);
  #dialogHelper = inject(DialogHelperService);
  selectHistory = inject(SelectHistoryService);
  #router = inject(Router);

  element = input<IEntity | ICompilation | undefined>();

  isEntity = computed(() => isEntity(this.element()));
  isCompilation = computed(() => isCompilation(this.element()));

  #customBrandingPlugin = inject<CustomBrandingPlugin>(CustomBrandingPlugin.providerToken, {
    optional: true,
  });
  customLogoAsset = computed(() => {
    const settings = this.#customBrandingPlugin?.settings();
    return settings?.base64Assets?.headerLogo;
  });

  canCreateInCurrentProfile = computed(() => {
    const profile = this.account.currentProfile();
    if (!profile) return false;
    const userId = this.account.user()?._id;
    if (!userId) return false;
    if (profile._id === this.account.userProfile()?._id || profile.ownerId === userId) return true;
    const membership = profile.members?.find(member => member.userId === userId);
    return !!membership && membership.role !== ProfileMemberRole.viewer;
  });

  public navigate(element: IEntity | ICompilation) {
    return this.#router.navigateByUrl(
      `/${isEntity(element) ? 'entity' : 'compilation'}/${element._id}`,
    );
  }

  public openEntityCreation(entity?: IEntity) {
    return this.#dialogHelper.editEntity(entity);
  }

  public openLoginDialog() {
    this.#dialogHelper.openLoginDialog();
  }

  public openRegisterDialog() {
    this.#dialogHelper.openRegisterDialog();
  }

  #sidenavService = inject(SidenavService);
  async onToggleSidenav() {
    await this.#sidenavService.openWithResult(SidenavListComponent);
  }
}
