import { Component, computed, input } from '@angular/core';
import { IContact, IInstitution, IPerson, isContact, isInstitution } from '@kompakkt/common';
import { ProfileCardComponent } from '../../profile-card/profile-card.component';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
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
    const references = this.person().contact_references;
    const firstContactRef = Object.values(references).find((value): value is IContact =>
      isContact(value),
    );
    return firstContactRef;
  });

  fullName = computed(() => {
    const person = this.person();
    return [person.prename, person.name].filter(name => !!name).join(' ');
  });

  roles = computed(() => {
    const roles = this.person().roles;
    const firstRoleArr = Object.values(roles).find(
      (value): value is string[] => Array.isArray(value) && value.length > 0,
    );
    return firstRoleArr?.map(role => role.split('_').join(' ').toLowerCase());
  });

  institutions = computed(() => {
    const institutions = this.person().institutions;
    const firstInstitutionArr = Object.values(institutions).find(
      (value): value is IInstitution[] =>
        Array.isArray(value) && value.length > 0 && value.every(inst => isInstitution(inst)),
    );
    return firstInstitutionArr;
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
