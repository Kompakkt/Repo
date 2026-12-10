import { Pipe, PipeTransform } from '@angular/core';
import { IInstitution, IPerson, isInstitution, isPerson } from '@kompakkt/common';
import { AnyEntity } from 'src/app/metadata';

export const isAgentInEntity = ({
  entity,
  agent,
}: {
  entity: AnyEntity;
  agent: IPerson | IInstitution;
}) => {
  if (isPerson(agent)) {
    return entity.persons.some(
      p =>
        p.contactReference.mail === agent.contactReference.mail &&
        p.prename === agent.prename &&
        p.name === agent.name,
    );
  } else if (isInstitution(agent)) {
    return entity.institutions.some(
      i =>
        i.name === agent.name &&
        i.address.street === agent.address.street &&
        i.address.number === agent.address.number,
    );
  }
  return false;
};

@Pipe({ name: 'isAgentInEntity' })
export class IsAgentInEntityPipe implements PipeTransform {
  transform(entity: AnyEntity, agent: IPerson | IInstitution): boolean {
    return isAgentInEntity({ entity, agent });
  }
}
