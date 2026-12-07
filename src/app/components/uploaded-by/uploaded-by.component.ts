import { Component, computed, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { isProfileType, type CreatorField, type ProfileReference } from '@kompakkt/common';
import { FluentPipe } from 'src/app/pipes/fluent.pipe';
import { ProfileCardComponent } from 'src/app/components/profile-card/profile-card.component';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-uploaded-by',
  templateUrl: './uploaded-by.component.html',
  styleUrls: ['./uploaded-by.component.scss'],
  imports: [RouterLink, MatButtonModule, MatIconModule, FluentPipe, ProfileCardComponent, DatePipe],
})
export class UploadedByComponent {
  creator = input<CreatorField | undefined>();
  creationDate = input<number | undefined>();

  profileId = computed<string | undefined>(() => this.#profileReference()?.profileId);

  creatorName = computed(() => {
    const creator = this.creator();
    return creator?.fullname || creator?.username;
  });

  #profileReference = computed<ProfileReference | undefined>(() => {
    const profile: unknown = this.creator()?.profile;
    if (!profile || typeof profile !== 'object') return undefined;
    const { profileId, type } = profile as Partial<ProfileReference>;
    if (typeof profileId !== 'string' || !profileId) return undefined;
    if (!isProfileType(type)) return undefined;
    return { profileId, type };
  });
}
