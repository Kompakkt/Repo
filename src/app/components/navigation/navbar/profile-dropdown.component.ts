import { Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { IPublicProfile, ProfileType } from '@kompakkt/common';
import { FluentPipe } from 'src/app/pipes/fluent.pipe';
import { getServerUrl } from 'src/app/util/get-server-url';
import { AccountService } from 'src/app/services/account.service';
import { DialogHelperService } from 'src/app/services/dialog-helper.service';

const constructProfileImageUrl = (
  profile: IPublicProfile | null | undefined,
): string | undefined => {
  const imageUrl = profile?.imageUrl;
  if (!imageUrl) return undefined;
  return imageUrl.startsWith('data:') ? imageUrl : getServerUrl(imageUrl);
};

@Component({
  selector: 'app-profile-dropdown',
  templateUrl: './profile-dropdown.component.html',
  styleUrls: ['./profile-dropdown.component.scss'],
  imports: [MatButtonModule, MatIconModule, MatMenuModule, RouterLink, FluentPipe],
})
export class ProfileDropdownComponent {
  account = inject(AccountService);
  #dialogHelper = inject(DialogHelperService);
  #router = inject(Router);

  otherProfiles = computed(() =>
    this.account
      .profiles()
      .filter(profile => profile._id !== this.account.currentProfile()?._id)
      .map(profile => ({
        ...profile,
        imageUrl: constructProfileImageUrl(profile),
      })),
  );

  currentProfileImageUrl = computed(
    () =>
      constructProfileImageUrl(this.account.currentProfile()) ?? '/assets/kompakkt-logo-cube.svg',
  );

  public logout() {
    void this.account.logout().then(() => this.#router.navigate(['/']));
  }

  public switchProfile(profile: IPublicProfile) {
    this.account.switchToProfile(profile);
    if (this.#router.url.startsWith('/profile')) {
      void this.#router.navigate(['/profile', profile.type, profile._id]);
    }
  }

  public editProfile(profile?: IPublicProfile) {
    const isCreate = !profile;
    void firstValueFrom(
      this.#dialogHelper
        .editProfile(profile ? profile : { type: ProfileType.organization })
        .afterClosed(),
    ).then(createdProfile => {
      if (!isCreate || !createdProfile) return;
      this.account.switchToProfile(createdProfile);
      void this.#router.navigateByUrl(`/profile/${createdProfile.type}/${createdProfile._id}`);
    });
  }
}
