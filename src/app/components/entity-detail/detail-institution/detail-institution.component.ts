import { Component, computed, input } from '@angular/core';

import { IInstitution } from '@kompakkt/common';
import { MatChipsModule } from '@angular/material/chips';
import { ProfileCardComponent } from '../../profile-card/profile-card.component';
import { isAddressValid } from 'src/app/metadata';

@Component({
  selector: 'app-detail-institution',
  templateUrl: './detail-institution.component.html',
  styleUrls: ['./detail-institution.component.scss'],
  imports: [MatChipsModule, ProfileCardComponent],
})
export class DetailInstitutionComponent {
  institution = input.required<IInstitution>();

  roles = computed(() => {
    const roles = this.institution().roles;
    return roles.length > 0
      ? roles.map(role => role.split('_').join(' ').toLowerCase())
      : undefined;
  });

  address = computed(() => {
    const address = this.institution().address;
    return isAddressValid(address) ? address : undefined;
  });
}
