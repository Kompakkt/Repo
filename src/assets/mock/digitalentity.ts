import { IDigitalEntity } from '@kompakkt/common';

export const mockDigitalEntity: IDigitalEntity = {
  _id: '5e78f5b7bd2980492e0373cd',
  biblioRefs: [
    {
      description: '',
      value:
        'Blom-Böer, I. 1999: Aegyptiaca Coloniensia. Katalog der ägyptischen Objekte des Seminars für Ägyptologie der Universität zu Köln, Köln, 23-27.',
    },
  ],
  creation: [
    {
      technique: 'Structure from Motion',
      program: 'Agisoft Photoscan',
      equipment: 'Nikon D200',
      date: '20.10.2017',
    },
  ],
  description:
    'The ushabti is 24,7 cm high, made of limestone and painted. It dates into the New Kingdom, 18th dynasty (ar. 1532-1292 BCE). The figurine was made for the deceased, in order to take over painful work in the afterworld.\n\nThis model was processed with the Structure from Motion technique provided by Agisoft Photoscan. The images were taken with the kind permission of the Egyptology department of the University of Cologne.',
  dimensions: [
    {
      type: 'cm',
      value: '24,7',
      name: 'Height',
    },
  ],
  discipline: ['Archaeology', 'Egyptology'],
  externalId: [],
  externalLink: [],
  files: [],
  institutions: [
    {
      _id: '5e46819f4dd0839e20685ef4',
      address: {
        building: '125',
        city: 'Cologne',
        country: 'Germany',
        number: '30',
        postcode: '50937',
        street: 'Kerpener Straße',
      },
      name: 'Institute of Archaeology',
      note: '',
      roles: ['CREATOR', 'EDITOR', 'DATA_CREATOR', 'CONTACT_PERSON'],
      university: 'University of Cologne',
    },
  ],
  licence: 'BYNCND',
  metadata_files: [],
  objecttype: 'model',
  other: [],
  persons: [
    {
      _id: '5e4681d54dd0839e20685ef5',
      contactReference: {
        creation_date: 1581679061881,
        mail: 's.hageneuer@uni-koeln.de',
        note: '',
        phonenumber: '+49-(0)221-470 5228',
      },
      name: 'Hageneuer',
      prename: 'Sebastian',
      roles: ['RIGHTS_OWNER', 'CREATOR', 'EDITOR', 'DATA_CREATOR', 'CONTACT_PERSON'],
    },
  ],
  statement: '',
  tags: ['Archaeology', 'Egyptology', 'Uschabti', 'Figurine', 'SfM', 'Terracotta'],
  title: 'Ushabti in form of a mummy for Djehutihotep',
  type: '',
};
