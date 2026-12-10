import { Component, input, model, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { IInstitution, IPerson, isInstitution, isPerson } from '@kompakkt/common';
import { AnyEntity, isAddressValid, isContactRefValid } from 'src/app/metadata';
import { ProfileCardComponent } from 'src/app/components/profile-card/profile-card.component';
import { DEFAULT_ROLES, formatRoleLabel } from '../shared';
import { FluentPipe } from 'src/app/pipes/fluent.pipe';

@Component({
  selector: 'app-agent-list',
  imports: [MatIconModule, MatButtonModule, MatChipsModule, ProfileCardComponent, FluentPipe],
  templateUrl: './agent-list.component.html',
  styleUrl: './agent-list.component.scss',
})
export class AgentListComponent {
  agents = model.required<Array<IPerson | IInstitution>>();
  entity = input.required<AnyEntity>();

  selectAgent = output<IPerson | IInstitution>();

  rolesFor(agent: IPerson | IInstitution): string[] | undefined {
    return agent.roles.length > 0 ? agent.roles : undefined;
  }

  contactFor(agent: IPerson | IInstitution) {
    if (!isPerson(agent)) return undefined;
    return isContactRefValid(agent.contactReference) ? agent.contactReference : undefined;
  }

  addressFor(agent: IPerson | IInstitution) {
    if (!isInstitution(agent)) return undefined;
    return isAddressValid(agent.address) ? agent.address : undefined;
  }

  // Defaults resolve to their translation key, custom roles are passed through as-is
  roleKey(role: string): string {
    const defaultRole = DEFAULT_ROLES.find(entry => entry.type === role);
    return defaultRole?.value ?? formatRoleLabel(role);
  }

  removeAgentRole(agent: IPerson | IInstitution, role: string) {
    this.agents.update(agents => {
      const clone = [...agents];
      const currentAgent = clone.find(a => a._id == agent._id);
      if (!currentAgent) return clone;

      const roleIndex = currentAgent.roles.indexOf(role);
      if (roleIndex > -1) currentAgent.roles.splice(roleIndex, 1);

      if (currentAgent.roles.length === 0) {
        const agentIndex = clone.indexOf(currentAgent);
        if (agentIndex > -1) clone.splice(agentIndex, 1);
      }

      return clone;
    });
  }

  removeAgent(agent: IPerson | IInstitution) {
    this.agents.update(agents => {
      const clone = [...agents];
      const currentAgent = clone.find(a => a._id == agent._id);
      if (!currentAgent) return clone;
      const agentIndex = clone.indexOf(currentAgent);
      if (agentIndex > -1) clone.splice(agentIndex, 1);
      return clone;
    });
  }
}
