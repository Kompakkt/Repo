import { Component, input, model, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { IInstitutionResolved, IPersonResolved, isInstitution, isPerson } from '@kompakkt/common';
import { AnyEntity } from 'src/app/metadata';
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
  agents = model.required<Array<IPersonResolved | IInstitutionResolved>>();
  entity = input.required<AnyEntity>();

  selectAgent = output<IPersonResolved | IInstitutionResolved>();

  rolesFor(agent: IPersonResolved | IInstitutionResolved): string[] {
    return agent.roles[this.entity()._id];
  }

  contactFor(agent: IPersonResolved | IInstitutionResolved) {
    return isPerson(agent) ? agent.contact_references[this.entity()._id] : undefined;
  }

  addressFor(agent: IPersonResolved | IInstitutionResolved) {
    return isInstitution(agent) ? agent.addresses[this.entity()._id] : undefined;
  }

  // Defaults resolve to their translation key, custom roles are passed through as-is
  roleKey(role: string): string {
    const defaultRole = DEFAULT_ROLES.find(entry => entry.type === role);
    return defaultRole?.value ?? formatRoleLabel(role);
  }

  removeAgentRole(agent: IPersonResolved | IInstitutionResolved, role: string) {
    const entityId = this.entity()._id;
    this.agents.update(agents => {
      const clone = [...agents];
      const currentAgent = clone.find(a => a._id == agent._id);
      if (!currentAgent) return clone;

      const roleIndex = currentAgent.roles[entityId].indexOf(role);
      if (roleIndex > -1) currentAgent.roles[entityId].splice(roleIndex, 1);

      if (currentAgent.roles[entityId].length === 0) {
        delete currentAgent.roles[entityId];
        const agentIndex = clone.indexOf(currentAgent);
        if (agentIndex > -1) clone.splice(agentIndex, 1);
      }

      return clone;
    });
  }

  removeAgent(agent: IPersonResolved | IInstitutionResolved) {
    const entityId = this.entity()._id;
    this.agents.update(agents => {
      const clone = [...agents];
      const currentAgent = clone.find(a => a._id == agent._id);
      if (!currentAgent) return clone;
      delete currentAgent.roles[entityId];
      const agentIndex = clone.indexOf(currentAgent);
      if (agentIndex > -1) clone.splice(agentIndex, 1);
      return clone;
    });
  }
}
