import {
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import {
  type IPublicProfile,
  isProfileType,
  type ProfileReference,
} from '@kompakkt/common';
import { PublicProfileCacheService } from 'src/app/services/public-profile-cache.service';

@Component({
  selector: 'app-profile-link',
  imports: [RouterLink, MatIconModule],
  templateUrl: './profile-link.component.html',
  styleUrl: './profile-link.component.scss',
})
export class ProfileLinkComponent {
  #cache = inject(PublicProfileCacheService);
  #requestedProfileId: string | undefined = undefined;

  profile = input.required<ProfileReference | null | undefined>();

  resolvedProfile = signal<IPublicProfile | undefined>(undefined);

  reference = computed<ProfileReference | undefined>(() => {
    const profile = this.profile();
    if (!profile) return undefined;
    const { profileId, type } = profile as Partial<ProfileReference>;
    if (typeof profileId !== 'string' || !profileId) return undefined;
    if (!isProfileType(type)) return undefined;
    return { profileId, type };
  });

  constructor() {
    effect(() => {
      const reference = this.reference();
      if (!reference) {
        this.#requestedProfileId = undefined;
        this.resolvedProfile.set(undefined);
        return;
      }
      if (reference.profileId === this.#requestedProfileId) return;
      this.#requestedProfileId = reference.profileId;
      void this.#cache.get(reference.profileId).then(profile => {
        if (this.#requestedProfileId !== reference.profileId) return;
        this.resolvedProfile.set(profile);
      });
    });
  }
}
