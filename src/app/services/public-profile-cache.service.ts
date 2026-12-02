import { Service, inject } from '@angular/core';
import { type IPublicProfile, isPublicProfile } from '@kompakkt/common';
import { BackendService } from './backend.service';

@Service()
export class PublicProfileCacheService {
  #backend = inject(BackendService);
  #cache = new Map<string, Promise<IPublicProfile | undefined>>();

  get(profileId: string): Promise<IPublicProfile | undefined> {
    let entry = this.#cache.get(profileId);
    if (!entry) {
      entry = this.#backend
        .getProfileById(profileId)
        .then(profile => (isPublicProfile(profile) ? profile : undefined))
        .catch(error => {
          console.error('Failed resolving public profile', profileId, error);
          this.#cache.delete(profileId);
          return undefined;
        });
      this.#cache.set(profileId, entry);
    }
    return entry;
  }
}
