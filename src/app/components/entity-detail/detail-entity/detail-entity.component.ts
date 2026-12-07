import { Component, computed, input } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { Licences } from 'src/app/metadata/licences';
import {
  ICreationTuple,
  IDigitalEntity,
  IInstitution,
  IPerson,
  IPhysicalEntity,
  isAddress,
  isDigitalEntity,
  isInstitution,
  isPerson,
  isPhysicalEntity,
} from '@kompakkt/common';
import { FluentPipe } from 'src/app/pipes/fluent.pipe';
import { DetailInstitutionComponent } from '../detail-institution/detail-institution.component';
import { DetailPersonComponent } from '../detail-person/detail-person.component';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';

const creationLabels = Object.entries({
  technique: 'k_detail-entity-creation-technique-label',
  program: 'k_detail-entity-creation-program-label',
  equipment: 'k_detail-entity-creation-equipment-label',
  date: 'k_detail-entity-creation-date-label',
} satisfies Record<keyof ICreationTuple, string>) as [keyof ICreationTuple, string][];

@Component({
  selector: 'app-detail-entity',
  templateUrl: './detail-entity.component.html',
  styleUrls: ['./detail-entity.component.scss'],
  imports: [
    MatDividerModule,
    MatExpansionModule,
    MatIconModule,
    DetailPersonComponent,
    DetailInstitutionComponent,
    FluentPipe,
  ],
})
export class DetailEntityComponent {
  entity = input.required<IDigitalEntity | IPhysicalEntity>();

  metadataFiles = computed(() => {
    const entity = this.entity();
    return entity.metadata_files;
  });

  hasMetadataFiles = computed(() => {
    return this.metadataFiles().length > 0;
  });

  bibRefs = computed(() => {
    const entity = this.entity();
    return entity.biblioRefs;
  });

  hasBibRefs = computed(() => {
    return this.bibRefs().length > 0;
  });

  externalLinks = computed(() => {
    const entity = this.entity();
    return entity.externalLink;
  });

  hasExternalLinks = computed(() => {
    return this.externalLinks().length > 0;
  });

  externalIds = computed(() => {
    const entity = this.entity();
    return entity.externalId;
  });

  hasExternalIds = computed(() => {
    return this.externalIds().length > 0;
  });

  persons = computed(() => {
    return this.entity().persons.filter(p => isPerson(p));
  });

  institutions = computed(() => {
    return this.entity().institutions.filter(i => isInstitution(i));
  });

  personsAndInstitutions = computed(
    () =>
      [
        ...this.persons().map(p => ({ kind: 'person', value: p })),
        ...this.institutions().map(i => ({ kind: 'institution', value: i })),
      ] as Array<{ kind: 'person'; value: IPerson } | { kind: 'institution'; value: IInstitution }>,
  );

  hasPersonsOrInstitutions = computed(() => {
    return this.persons().length + this.institutions().length > 0;
  });

  creations = computed(() => {
    return this.digitalEntity()?.creation ?? [];
  });

  creationEntries = computed(() => {
    return this.creations().map(creation =>
      creationLabels
        .map(([key, label]) => ({ label, value: creation[key] }))
        .filter(entry => entry.value),
    );
  });

  hasCreations = computed(() => {
    return this.creations().length > 0;
  });

  digitalEntity = computed(() => {
    const entity = this.entity();
    return isDigitalEntity(entity) ? (entity as IDigitalEntity) : undefined;
  });

  physicalEntity = computed(() => {
    const entity = this.entity();
    return isPhysicalEntity(entity) ? (entity as IPhysicalEntity) : undefined;
  });

  place = computed(() => {
    return this.physicalEntity()?.place;
  });

  dimensions = computed(() => {
    return this.physicalEntity()?.dimensions ?? [];
  });

  hasDimensions = computed(() => {
    return this.dimensions().length > 0;
  });

  address = computed(() => {
    const address = this.place()?.address;
    if (!address) return undefined;
    return isAddress(address) ? address : undefined;
  });

  Licenses = Licences;
}
