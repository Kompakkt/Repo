import { Component, computed, inject, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AnimatedImageDirective } from 'src/app/directives/animated-image.directive';
import { getServerUrl } from 'src/app/util/get-server-url';
import { IPublicProfile, ProfileType } from '@kompakkt/common';
import { FluentPipe } from 'src/app/pipes/fluent.pipe';
import { CacheManagerService } from 'src/app/services/cache-manager.service';
import { BackendService } from 'src/app/services/backend.service';
import { getAvailableFullName } from 'src/app/util/profile-helpers';

@Component({
  selector: 'app-profile-page-header',
  templateUrl: './profile-page-header.component.html',
  styleUrls: ['./profile-page-header.component.scss'],
  imports: [MatIconModule, MatButtonModule, MatTooltipModule, FluentPipe, AnimatedImageDirective],
})
export class ProfilePageHeaderComponent {
  #cache = inject(CacheManagerService);
  #backend = inject(BackendService);

  profileData = input<IPublicProfile | undefined>();
  isOwnProfile = input<boolean>(true);
  editProfile = output<void>();

  #userResource = this.#cache.cachedResource({
    params: () => {
      const id = this.profileData()?._id;
      return id ? { id } : undefined;
    },
    key: params => (params ? `public-profile:user:${params.id}` : 'undefined'),
    retrieve: params =>
      params?.id ? this.#backend.getUserOfProfile(params.id) : Promise.resolve(undefined),
  });
  user = computed(() => (this.#userResource.hasValue() ? this.#userResource.value() : undefined));

  fullName = computed(() =>
    getAvailableFullName({
      user: this.user(),
      profile: this.profileData(),
      agent: undefined,
      fallbackName: '',
    }),
  );
  imageUrl = computed(() => {
    const imageUrl = this.profileData()?.imageUrl;
    if (!imageUrl) return '/assets/kompakkt-logo-cube.svg';
    return imageUrl.startsWith('data:') ? imageUrl : getServerUrl(`${imageUrl}?t=${Date.now()}`);
  });
  isOrganization = computed(() => this.profileData()?.type === ProfileType.organization);
}
