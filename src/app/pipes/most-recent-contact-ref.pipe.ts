import { Pipe, PipeTransform } from '@angular/core';
import { IContact, IPerson } from '@kompakkt/common';
import { isContactRefValid } from '../metadata';

@Pipe({ name: 'mostRecentContactRef' })
export class MostRecentContactRefPipe implements PipeTransform {
  transform(person: IPerson): IContact | undefined {
    return isContactRefValid(person.contactReference) ? person.contactReference : undefined;
  }
}
