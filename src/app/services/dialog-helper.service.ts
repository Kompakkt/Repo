import { inject, Service } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

import { firstValueFrom } from 'rxjs';
import {
  ConfirmationDialogComponent,
  type ConfirmationDialogData,
} from '../dialogs/confirmation-dialog/confirmation-dialog.component';
import { ProfilePageEditComponent } from 'src/app/dialogs/profile-page-edit/profile-page-edit.component';
import {
  IPublicProfile,
  Collection,
  ICompilation,
  IEntity,
  isCompilation,
  isEntity,
} from '@kompakkt/common';
import {
  AuthDialogComponent,
  AuthDialogData,
  AuthDialogResult,
} from '../dialogs/auth-dialog/auth-dialog.component';
import { EntityDownloadDialogComponent } from '../dialogs/entity-download-dialog/entity-download-dialog.component';
import {
  ViewerDialogComponent,
  ViewerDialogData,
} from '../dialogs/viewer-dialog/viewer-dialog.component';
import { IDownloadOptions } from './backend.service';
import { CreateOrEditCompilationComponent } from '../dialogs/create-new-compilation/create-or-edit-compilation.component';
import { CreateNewEntityComponent } from '../dialogs/create-new-entity/create-new-entity.component';
import {
  AddToCompilationComponent,
  AddToCompilationResult,
} from '../dialogs/add-to-compilation/add-to-compilation.component';
import {
  RemoveFromCompilationComponent,
  RemoveFromCompilationResult,
} from '../dialogs/remove-from-compilation/remove-from-compilation.component';
import {
  ChangeObjectOrderComponent,
  ChangeObjectOrderData,
  ChangeObjectOrderResult,
} from '../dialogs/change-object-order/change-object-order.component';
import { ManageOwnershipComponent } from '../dialogs/manage-ownership/manage-ownership.component';
import { EmbedObjectDialogComponent } from '../dialogs/embed-object-dialog/embed-object-dialog.component';
import { NewsDialogComponent } from '../dialogs/news-dialog/news-dialog.component';
import type { INewsItem } from '@kompakkt/common';
import { RegisterDialogComponent } from '../dialogs/register-dialog/register-dialog.component';
import { OnboardingDialogComponent } from '../dialogs/onboarding-dialog/onboarding-dialog.component';
import { EditEntityDialogComponent } from '../dialogs/edit-entity-dialog/edit-entity-dialog.component';
import { VisibilityAndAccessDialogComponent } from '../dialogs/visibility-and-access-dialog/visibility-and-access-dialog.component';
import { EventsService } from './events.service';
import { AccountService } from './account.service';

@Service()
export class DialogHelperService {
  #account = inject(AccountService);
  #dialog = inject(MatDialog);
  #events = inject(EventsService);

  public openLoginDialog() {
    const ref = this.#dialog.open(AuthDialogComponent);

    void firstValueFrom(ref.afterClosed()).then(() => {
      this.#events.updateSearchEvent();
    });

    return ref;
  }

  public openRegisterDialog() {
    return this.#dialog.open(RegisterDialogComponent);
  }

  public openOnboardingDialog() {
    return this.#dialog.open(OnboardingDialogComponent, { disableClose: true });
  }

  public openEmbedDialog(data: IEntity | ICompilation) {
    return this.#dialog.open(EmbedObjectDialogComponent, {
      data,
    });
  }

  public openViewerDialog(data: ViewerDialogData) {
    return this.#dialog.open<ViewerDialogComponent, ViewerDialogData>(ViewerDialogComponent, {
      data,
      id: 'viewer-dialog',
    });
  }

  public createOrEditCompilation(data?: ICompilation) {
    const ref = this.#dialog.open<CreateOrEditCompilationComponent, ICompilation, ICompilation>(
      CreateOrEditCompilationComponent,
      { data, disableClose: true },
    );
    void firstValueFrom(ref.afterClosed()).then(() => {
      this.#account.updateTrigger$.next(Collection.compilation);
      this.#events.updateSearchEvent();
    });
    return ref;
  }

  public changeObjectOrder(data: ChangeObjectOrderData) {
    const ref = this.#dialog.open<
      ChangeObjectOrderComponent,
      ChangeObjectOrderData,
      ChangeObjectOrderResult
    >(ChangeObjectOrderComponent, {
      data,
      disableClose: true,
    });
    void firstValueFrom(ref.afterClosed()).then(result => {
      if (!result) return;
      this.#account.updateTrigger$.next(Collection.compilation);
      this.#events.updateSearchEvent();
    });
    return ref;
  }

  public removeFromCompilation(data: ICompilation) {
    const ref = this.#dialog.open<
      RemoveFromCompilationComponent,
      ICompilation,
      RemoveFromCompilationResult
    >(RemoveFromCompilationComponent, {
      data,
      disableClose: true,
    });
    void firstValueFrom(ref.afterClosed()).then(() => {
      this.#account.updateTrigger$.next(Collection.compilation);
      this.#events.updateSearchEvent();
    });
    return ref;
  }

  public addToCompilation(data?: IEntity[]) {
    const ref = this.#dialog.open<AddToCompilationComponent, IEntity[], AddToCompilationResult>(
      AddToCompilationComponent,
      { data, disableClose: true },
    );
    void firstValueFrom(ref.afterClosed()).then(() => {
      this.#account.updateTrigger$.next(Collection.compilation);
      this.#events.updateSearchEvent();
    });
    return ref;
  }

  public editSettingsInViewer(element: IEntity | undefined) {
    if (!element) return;
    return this.#dialog.open(EditEntityDialogComponent, {
      data: element,
      id: 'explore-entity-dialog',
      disableClose: true,
    });
  }

  public editEntity(element?: IEntity) {
    const ref = this.#dialog.open(CreateNewEntityComponent, {
      data: element,
      disableClose: !!element,
    });

    void firstValueFrom(ref.afterClosed()).then(() => {
      this.#account.updateTrigger$.next(Collection.entity);
      this.#events.updateSearchEvent();
    });

    return ref;
  }

  public editVisibilityAndAccess(element: IEntity[] | ICompilation[]) {
    const ref = this.#dialog.open<VisibilityAndAccessDialogComponent, IEntity[] | ICompilation[]>(
      VisibilityAndAccessDialogComponent,
      {
        data: element,
        disableClose: true,
      },
    );

    void firstValueFrom(ref.afterClosed()).then(() => {
      this.#account.updateTrigger$.next(Collection.entity);
      this.#account.updateTrigger$.next(Collection.compilation);
      this.#events.updateSearchEvent();
    });

    return ref;
  }

  public editProfile(profile?: Partial<IPublicProfile>) {
    const ref = this.#dialog.open<
      ProfilePageEditComponent,
      Partial<IPublicProfile> | undefined,
      IPublicProfile
    >(ProfilePageEditComponent, {
      width: '800px',
      data: profile,
    });

    void firstValueFrom(ref.afterClosed()).then(updatedProfile => {
      if (!updatedProfile) return;
      this.#account.updateTrigger$.next('profile');
    });

    return ref;
  }

  async openEntityDownloadDialog(entity: IEntity, downloadOptions: IDownloadOptions) {
    const ref = this.#dialog.open(EntityDownloadDialogComponent, {
      data: {
        entity,
        downloadOptions,
      },
    });

    return ref;
  }

  async openTransferOwnershipDialog(data: IEntity | ICompilation) {
    const dialogRef = this.#dialog.open(ManageOwnershipComponent, {
      data,
      disableClose: false,
    });

    void firstValueFrom(dialogRef.afterClosed()).then(() => {
      if (isEntity(data)) {
        this.#account.updateTrigger$.next(Collection.entity);
      } else if (isCompilation(data)) {
        this.#account.updateTrigger$.next(Collection.compilation);
      }
    });
  }

  async confirm(message: string, title?: string) {
    const data: ConfirmationDialogData = title ? { title, message } : message;

    const confirmDialog = this.#dialog.open<
      ConfirmationDialogComponent,
      ConfirmationDialogData,
      void | boolean
    >(ConfirmationDialogComponent, { data });

    const result = await firstValueFrom(confirmDialog.afterClosed());
    const confirmed = !!result;
    return confirmed;
  }

  async verifyAuthentication(text: string, args?: Record<string, unknown>) {
    const user = await this.#account.getUserDataSnapshot();
    const loginDialog = this.#dialog.open<AuthDialogComponent, AuthDialogData, AuthDialogResult>(
      AuthDialogComponent,
      {
        data: {
          concern: text,
          concernArgs: args,
          username: user?.username,
          mode: user ? 'reauth' : 'login',
          strategy: user?.strategy,
        },
        disableClose: true,
      },
    );

    const result = await firstValueFrom(loginDialog.afterClosed());
    return result;
  }

  async confirmWithAuth(confirmText: string, authText: string, authArgs?: Record<string, unknown>) {
    // Get confirmation
    const confirmed = await this.confirm(confirmText);
    if (!confirmed) return undefined;

    // Get and cache login data
    const loginData = await this.verifyAuthentication(authText, authArgs);
    return loginData;
  }

  public openCreateNewsDialog() {
    return this.#dialog.open<NewsDialogComponent, undefined, INewsItem>(NewsDialogComponent, {
      disableClose: true,
    });
  }

  public openEditNewsDialog(item: INewsItem) {
    return this.#dialog.open<NewsDialogComponent, INewsItem, INewsItem>(NewsDialogComponent, {
      data: item,
      disableClose: true,
    });
  }
}
