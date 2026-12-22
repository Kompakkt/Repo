import ObjectID from 'bson-objectid';
import {
  IAddress,
  IBaseEntity,
  IContact,
  ICreationTuple,
  IDescriptionValueTuple,
  IDigitalEntity,
  IDimensionTuple,
  IFile,
  IInstitution,
  IPerson,
  IPhysicalEntity,
  IPlaceTuple,
  ITypeValueTuple,
} from '@kompakkt/common';
import { isFreeLicence } from './licences';
import { SchemaPathTree, validateTree, ValidationError } from '@angular/forms/signals';

const getObjectId = () => new ObjectID().toString();

const empty = (value: string | number | unknown[] | null | undefined): boolean =>
  value === null || value === undefined || typeof value === 'number'
    ? value! <= 0
    : value.length === 0;
const emptyProps = (arr: unknown[], props?: string[]) =>
  !empty(arr) &&
  arr.find(el => {
    if (typeof el === 'object' && el !== null) {
      const keys = Object.keys(el);
      for (const prop of props ?? keys) if (empty(el[prop])) return true;
    }
    return false;
  });

export const entityHasRole = ({ persons, institutions }: IBaseEntity, role: string): boolean => {
  return [...persons, ...institutions].some(a => a.roles.includes(role));
};

const emptyBaseEntity = (): IBaseEntity =>
  ({
    _id: getObjectId(),
    extensions: {},
    title: '',
    description: '',
    externalId: [],
    externalLink: [],
    biblioRefs: [],
    other: [],
    metadata_files: [],
    persons: [],
    institutions: [],
  }) satisfies IBaseEntity;
export const isBaseEntityValid = (entity: Omit<IBaseEntity, '_id'>): boolean => {
  // Every entity needs a title
  if (empty(entity.title)) return false;

  // Every entity needs a description
  if (empty(entity.description)) return false;

  // Every person of an entity needs to be valid
  if (entity.persons.some(p => !isPersonValid(p))) return false;

  // Every institution of an entity needs to be valid
  if (entity.institutions.some(i => !isInstitutionValid(i))) return false;

  // Any existing external identifier needs all fields filled
  if (emptyProps(entity.externalId)) return false;

  // Any existing external link needs all fields filled
  if (emptyProps(entity.externalLink)) return false;

  // Any existing bibliographic reference needs a value
  if (emptyProps(entity.biblioRefs, ['value'])) return false;

  // Any additional information added as 'other' needs all fields filled
  if (emptyProps(entity.other)) return false;

  // Any added metadata file needs correctly filled fields
  if (emptyProps(entity.metadata_files)) return false;

  return true;
};

export const emptyDigitalEntity = (): IDigitalEntity =>
  ({
    ...emptyBaseEntity(),
    type: '',
    licence: '',
    licenceAttribution: '',
    discipline: [],
    tags: [],
    dimensions: [],
    creation: [],
    files: [],
    statement: '',
    objecttype: '',
  }) satisfies IDigitalEntity;
export const isDigitalEntityValid = (entity: IDigitalEntity): boolean => {
  if (!isBaseEntityValid(entity)) return false;

  const { persons, institutions, phyObjs } = entity;
  const combined = [...persons, ...institutions];

  // Either a person or an institution must be supplied per entity
  if (empty(combined)) return false;

  // Every entity needs atleast 1 rights owner person/institution
  if (!entityHasRole(entity, 'RIGHTS_OWNER')) return false;

  // Every entity needs atleast 1 contact person
  if (!entityHasRole(entity, 'CONTACT_PERSON')) return false;

  // Every physical entity needs to be valid
  if (phyObjs && !isPhysicalEntityValid(phyObjs)) return false;

  // Every digital entity needs a licence with attribution if neccessary
  if (!entity.licence || (!isFreeLicence(entity.licence) && !entity.licenceAttribution?.trim()))
    return false;

  return true;
};

export const FormFieldGroups = {
  General: 'General information',
  Licence: 'Licence',
  RelatedAgents: 'Related persons and institutions',
  Creation: 'Creation',
  Identifiers: 'External Identifiers',
  Links: 'External Links',
  BiblioRefs: 'Bibliographic references',
  MetadataFiles: 'Metadata files',
  ReferenceObject: 'Reference object',
} as const;
export type FormFieldGroupsKeys = keyof typeof FormFieldGroups;
export type FormFieldGroupsValues = (typeof FormFieldGroups)[FormFieldGroupsKeys];
export const isFormFieldGroupValue = (key: string): key is FormFieldGroupsValues => {
  return (Object.values(FormFieldGroups) as string[]).includes(key);
};

export const FormFieldGroupLabelKeys = {
  General: 'k_entity-tab-general',
  Licence: 'k_entity-tab-licence',
  RelatedAgents: 'k_entity-tab-related-agents',
  Creation: 'k_entity-tab-creation',
  Identifiers: 'k_entity-tab-identifiers',
  Links: 'k_entity-tab-links',
  BiblioRefs: 'k_entity-tab-biblio-refs',
  MetadataFiles: 'k_entity-tab-metadata-files',
  ReferenceObject: 'k_entity-tab-reference-object',
} as const satisfies Record<FormFieldGroupsKeys, string>;

// Error kinds of the metadata validators are the group titles themselves
export const FormFieldGroupKindKeys: Record<string, string> = Object.fromEntries(
  (Object.keys(FormFieldGroups) as FormFieldGroupsKeys[]).map(group => [
    FormFieldGroups[group],
    FormFieldGroupLabelKeys[group],
  ]),
);

export const validateDigitalEntity = (path: SchemaPathTree<IDigitalEntity>) => {
  validateTree(path, ctx => {
    const value = ctx.value();
    if (!value) return;

    const errors = new Array<ValidationError>();

    if (value.title.trim().length === 0)
      errors.push({
        kind: FormFieldGroups.General,
        message: 'k_entity-validation-title-required',
      });

    if (value.description.trim().length === 0)
      errors.push({
        kind: FormFieldGroups.General,
        message: 'k_entity-validation-description-required',
      });

    return errors;
  });

  validateTree(path, ctx => {
    const value = ctx.value();
    if (!value) return;
    const licence = value.licence.trim();

    if (licence.length === 0)
      return {
        kind: FormFieldGroups.Licence,
        message: 'k_entity-validation-licence-required',
      };

    if (!isFreeLicence(licence) && (value.licenceAttribution?.trim().length ?? 0) === 0)
      return {
        kind: FormFieldGroups.Licence,
        message: 'k_entity-validation-licence-attribution-required',
      };
  });

  validateTree(path, ctx => {
    const value = ctx.value();
    if (!value) return;

    const agents = [...value.persons, ...value.institutions];

    if (agents.length === 0)
      return {
        kind: FormFieldGroups.RelatedAgents,
        message: 'k_entity-validation-agents-required',
      };

    const errors = new Array<ValidationError>();

    if (!entityHasRole(value, 'RIGHTS_OWNER'))
      errors.push({
        kind: FormFieldGroups.RelatedAgents,
        message: 'k_entity-validation-rights-owner-required',
      });

    if (!entityHasRole(value, 'CONTACT_PERSON'))
      errors.push({
        kind: FormFieldGroups.RelatedAgents,
        message: 'k_entity-validation-contact-person-required',
      });

    return errors;
  });

  validateTree(path, ctx => {
    const value = ctx.value().phyObjs;
    if (!value || !value.title || !value.description || !value.place || !value.place.name) return;
    const allEmpty = empty(value.title) && empty(value.description) && empty(value.place.name);
    if (allEmpty) return;
    const errors = new Array<ValidationError>();
    if (value.title.trim().length === 0)
      errors.push({
        kind: FormFieldGroups.ReferenceObject,
        message: 'k_entity-validation-title-required',
      });

    if (value.description.trim().length === 0)
      errors.push({
        kind: FormFieldGroups.ReferenceObject,
        message: 'k_entity-validation-description-required',
      });

    if (value.place.name.trim().length === 0)
      errors.push({
        kind: FormFieldGroups.ReferenceObject,
        message: 'k_entity-validation-place-name-required',
      });

    return errors;
  });
};

export const emptyPhysicalEntity = (): IPhysicalEntity => {
  const { _id, ...base } = emptyBaseEntity();
  return {
    ...base,
    place: {
      name: '',
      geopolarea: '',
      address: {
        building: '',
        city: '',
        country: '',
        number: '',
        postcode: '',
        street: '',
      },
    },
    collection: '',
    dimensions: [],
  } satisfies IPhysicalEntity;
};
export const isPhysicalEntityValid = (entity: IPhysicalEntity, allowEmpty = true): boolean => {
  const { title, description, place } = entity;
  const allEmpty = empty(title) && empty(description) && empty(place.name);
  const someEmpty = empty(title) || empty(description) || empty(place.name);

  // Untouched
  if (allEmpty && allowEmpty) return true;

  // Touched
  if (someEmpty) return false;
  if (!isBaseEntityValid(entity)) return false;

  return true;
};

export const emptyPerson = (): IPerson =>
  ({
    _id: getObjectId(),
    prename: '',
    name: '',
    roles: [],
    contactReference: emptyContactRef(),
  }) satisfies IPerson;
export const isPersonValid = (person: IPerson) => {
  const { prename, name } = person;

  // Every person needs a prename
  if (empty(prename)) return false;

  // Every person needs a name
  if (empty(name)) return false;

  // Every person needs atleast 1 role
  if (empty(person.roles)) return false;

  // Contact persons need a mail address
  const mail = person.contactReference?.mail ?? '';
  if (person.roles.includes('CONTACT_PERSON') && empty(mail)) return false;

  return true;
};

export const emptyInstitution = (): IInstitution =>
  ({
    _id: getObjectId(),
    name: '',
    university: '',
    roles: [],
    note: '',
    address: emptyAddress(),
  }) satisfies IInstitution;
export const isInstitutionValid = (institution: IInstitution) => {
  // Every institution needs a name
  if (empty(institution.name)) return false;

  // Every institution needs atleast 1 role
  if (empty(institution.roles)) return false;

  // Every institution needs a valid address
  const address = institution.address;
  if (!address || !isAddressValid(address)) return false;

  return true;
};

export const emptyAddress = (): IAddress =>
  ({
    building: '',
    number: '',
    street: '',
    postcode: '',
    city: '',
    country: '',
  }) satisfies IAddress;
export const formatAddress = (address: IAddress) => {
  const lines = [
    [address.country],
    [address.postcode, address.city],
    [address.street, address.number],
    [address.building],
  ]
    .map(s => s.join(' ').trim())
    .filter(_ => _);
  return lines.every(line => line.length === 0) ? 'Empty address' : lines.join('\n');
};
export const isAddressValid = (address: IAddress): boolean => {
  if (empty(address.street)) return false;
  if (empty(address.postcode)) return false;
  if (empty(address.city)) return false;
  return true;
};

export const emptyContactRef = (): IContact =>
  ({
    mail: '',
    phonenumber: '',
    note: '',
    creation_date: Date.now(),
  }) satisfies IContact;
export const formatContactRef = (ref: IContact) => {
  const joined = [ref.mail, ref.phonenumber, ref.note].filter(_ => _).join(' ');
  return joined.trim().length === 0 ? 'Empty contact reference' : joined;
};
export const isContactRefValid = (ref: IContact): boolean => {
  if (empty(ref.mail)) return false;
  return true;
};

export const emptyTypeValueTuple = (): ITypeValueTuple =>
  ({
    type: '',
    value: '',
  }) satisfies ITypeValueTuple;
export const isTypeValueTupleValid = (tuple: ITypeValueTuple) => {
  if (empty(tuple.type)) return false;
  if (empty(tuple.value)) return false;
  return true;
};

export const emptyDimensionTuple = (): IDimensionTuple =>
  ({
    ...emptyTypeValueTuple(),
    name: '',
  }) satisfies IDimensionTuple;
export const isDimensionTupleValid = (tuple: IDimensionTuple) => {
  if (!isTypeValueTupleValid(tuple)) return false;
  if (empty(tuple.name)) return false;
  return true;
};

export const emptyCreationTuple = (): ICreationTuple =>
  ({
    technique: '',
    program: '',
    equipment: '',
    date: '',
  }) satisfies ICreationTuple;
export const isCreationTupleValid = (tuple: ICreationTuple): boolean => {
  if (empty(tuple.technique) && empty(tuple.program) && empty(tuple.equipment) && empty(tuple.date))
    return false;
  return true;
};

export const emptyDescriptionValueTuple = (): IDescriptionValueTuple =>
  ({
    description: '',
    value: '',
  }) satisfies IDescriptionValueTuple;
export const isDescriptionValueTupleValid = (
  tuple: IDescriptionValueTuple,
  requireDescription = true,
) => {
  if (requireDescription && empty(tuple.description)) return false;
  // if (empty(obj.value)) return false;

  return true;
};

export const emptyPlaceTuple = (): IPlaceTuple => ({
  name: '',
  geopolarea: '',
  address: emptyAddress(),
});
export const isPlaceTupleValid = (tuple: IPlaceTuple) => {
  if (empty(tuple.name) && empty(tuple.geopolarea) && !isAddressValid(tuple.address)) return false;
  return true;
};

export const emptyFileTuple = (): IFile =>
  ({
    file_name: '',
    file_link: '',
    file_size: 0,
    file_format: '',
  }) satisfies IFile;
export const isFileTupleValid = (tuple: IFile) => {
  if (empty(tuple.file_name)) return false;
  if (empty(tuple.file_link)) return false;
  return true;
};

export type AnyEntity = IDigitalEntity | IPhysicalEntity;
