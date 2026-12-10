import { Pipe, PipeTransform } from '@angular/core';
import { IAddress, IInstitution, IPerson, isInstitution } from '@kompakkt/common';
import { isAddressValid } from '../metadata';

@Pipe({ name: 'mostRecentAddress' })
export class MostRecentAddressPipe implements PipeTransform {
  transform(agent: IPerson | IInstitution): IAddress | undefined {
    return isInstitution(agent) && isAddressValid(agent.address) ? agent.address : undefined;
  }
}
