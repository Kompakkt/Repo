import { Component, computed, inject, input } from '@angular/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router } from '@angular/router';
import { type IPublicProfile, type IInstitution, type IPerson } from '@kompakkt/common';
import { AnimatedImageDirective } from 'src/app/directives/animated-image.directive';
import { FluentPipe } from 'src/app/pipes/fluent.pipe';
import { BackendService } from 'src/app/services/backend.service';
import { CacheManagerService } from 'src/app/services/cache-manager.service';
import { getServerUrl } from 'src/app/util/get-server-url';
import { getAvailableFullName } from 'src/app/util/profile-helpers';

@Component({
  imports: [FluentPipe, AnimatedImageDirective, MatTooltipModule],
  selector: 'app-profile-card',
  styleUrl: './profile-card.component.scss',
  templateUrl: './profile-card.component.html',
  host: {
    '[class.clickable]': 'hasProfileUrl() && clickable()',
    '[class.small]': 'small()',
  },
})
export class ProfileCardComponent {
  #backend = inject(BackendService);
  #cache = inject(CacheManagerService);
  #router = inject(Router);
  profileId = input<string>();
  agent = input<IPerson | IInstitution>();
  fallbackName = input<string>();
  clickable = input<boolean>(true);
  small = input<boolean>(false);

  profileResource = this.#cache.cachedResource({
    params: () => {
      const id = this.profileId();
      return id ? { id } : undefined;
    },
    key: params => (params ? `public-profile:${params.id}` : 'undefined'),
    retrieve: params =>
      params?.id ? this.#backend.getProfileById(params.id) : Promise.resolve(undefined),
  });

  userResource = this.#cache.cachedResource({
    params: () => {
      const id = this.profileId();
      return id ? { id } : undefined;
    },
    key: params => (params ? `public-profile:user:${params.id}` : 'undefined'),
    retrieve: params =>
      params?.id ? this.#backend.getUserOfProfile(params.id) : Promise.resolve(undefined),
  });

  profile = computed<IPublicProfile | undefined>(() =>
    this.profileResource.hasValue() ? (this.profileResource.value() ?? undefined) : undefined,
  );

  user = computed(() =>
    this.userResource.hasValue() ? (this.userResource.value() ?? undefined) : undefined,
  );

  isLoading = computed(() => {
    if (!this.profileId()) return false;
    return this.profileResource.isLoading() || this.userResource.isLoading();
  });

  showSkeleton = computed(() => this.isLoading() && !this.agent() && !this.fallbackName());

  fullName = computed(() =>
    getAvailableFullName({
      user: this.user(),
      profile: this.profile(),
      fallbackName: this.fallbackName(),
      agent: this.agent(),
    }),
  );

  imageUrl = computed(() => {
    const imageUrl = this.profile()?.imageUrl;
    if (!imageUrl) return '/assets/kompakkt-logo-cube.svg';
    return imageUrl.startsWith('data:') ? imageUrl : getServerUrl(imageUrl);
  });

  profileUrlSegments = computed(() => {
    const profile = this.profile();
    if (!profile) return undefined;
    return ['/profile', profile.type, profile._id];
  });
  hasProfileUrl = computed(() => !!this.profileUrlSegments()?.length);

  onClick() {
    if (!this.clickable()) return;
    const segments = this.profileUrlSegments();
    if (!segments) return;
    const url = this.#router.serializeUrl(this.#router.createUrlTree(segments));
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
