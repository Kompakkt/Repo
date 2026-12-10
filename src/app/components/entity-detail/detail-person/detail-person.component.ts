import { Component, computed, input } from '@angular/core';
import { IPerson } from '@kompakkt/common';
import { ProfileCardComponent } from '../../profile-card/profile-card.component';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { isContactRefValid } from 'src/app/metadata';
import { DEFAULT_ROLES, formatRoleLabel } from '../../metadata/agents/shared';

@Component({
  selector: 'app-detail-person',
  templateUrl: './detail-person.component.html',
  styleUrls: ['./detail-person.component.scss'],
  imports: [MatIconModule, MatChipsModule, ProfileCardComponent],
})
export class DetailPersonComponent {
  person = input.required<IPerson>();

  contactRef = computed(() => {
    const reference = this.person().contactReference;
    return isContactRefValid(reference) ? reference : undefined;
  });

  fullName = computed(() => {
    const person = this.person();
    return [person.prename, person.name].filter(name => !!name).join(' ');
  });

  roles = computed(() => {
    const roles = this.person().roles;
    return roles.length > 0
      ? roles.map(role => role.split('_').join(' ').toLowerCase())
      : undefined;
  });

  imageUrl = computed(() => {
    return '/assets/kompakkt-logo-cube.svg';
  });

  // Defaults resolve to their translation key, custom roles are passed through as-is
  roleKey(role: string): string {
    const defaultRole = DEFAULT_ROLES.find(entry => entry.type === role);
    return defaultRole?.value ?? formatRoleLabel(role);
  }
}
