import { inject, Pipe, PipeTransform } from '@angular/core';
import { IPerson } from '@kompakkt/common';
import { AccountService } from 'src/app/services/account.service';

@Pipe({ name: 'isAgentSelf' })
export class IsAgentSelfPipe implements PipeTransform {
  #account = inject(AccountService);

  transform(value: IPerson): boolean {
    const user = this.#account.user();
    if (!user) return false;
    return value.contactReference.mail === user.mail;
  }
}
