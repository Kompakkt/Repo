import {
  AfterViewInit,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  output,
  signal,
  TemplateRef,
  viewChild,
  viewChildren,
  effect,
} from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatRadioModule } from '@angular/material/radio';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterModule } from '@angular/router';
import {
  Pagination,
  PaginationComponent,
} from 'src/app/components/pagination/pagination.component';
import { FluentPipe } from 'src/app/pipes/fluent.pipe';
import { SelectionService } from 'src/app/services/selection.service';
import { Collection, IEntity, isEntity, isMetadataEntity } from '@kompakkt/common';
import { SelectionContainerComponent } from 'src/app/components/selection/selection-container.component';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { ExploreFilterOption } from '../../explore/explore-filter-option/explore-filter-option.component';
import {
  AvailableAnnotationOptions,
  AvailableMiscOptions,
  reduceExploreFilterOptions,
  SortOrder,
} from '../../explore/shared-types';
import { ExploreFilterSidenavOptionsService } from '../../explore/explore-filter-sidenav/explore-filter-sidenav.component';
import { PermissionService } from 'src/app/services/permissions.service';
import { GridElementComponent } from 'src/app/components/grid-element/grid-element.component';
import { AccountService } from 'src/app/services/account.service';
import { BackendService } from 'src/app/services/backend.service';
import { DialogHelperService } from 'src/app/services/dialog-helper.service';
import { SnackbarService } from 'src/app/services/snackbar.service';

const getAnnotationCount = (entity: IEntity): number => {
  if (entity.__annotationCount !== undefined) {
    return entity.__annotationCount;
  }
  return Object.keys(entity.annotations || {}).length;
};

@Component({
  selector: 'app-profile-entities',
  templateUrl: './entities.component.html',
  styleUrls: ['./entities.component.scss'],
  imports: [
    RouterModule,
    MatChipsModule,
    MatTooltipModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatRadioModule,
    MatMenuModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatDividerModule,
    MatSlideToggleModule,
    GridElementComponent,
    FluentPipe,
    SelectionContainerComponent,
    MatCheckboxModule,
    PaginationComponent,
  ],
})
export class ProfileEntitiesComponent implements AfterViewInit {
  #account = inject(AccountService);
  #backend = inject(BackendService);
  #helper = inject(DialogHelperService);
  #_rootSelectionService = inject(SelectionService);
  #snackbar = inject(SnackbarService);
  permission = inject(PermissionService);

  #sidenavOptionsService = inject(ExploreFilterSidenavOptionsService);

  searchText = input<string>('');
  searchText$ = toObservable(this.searchText);
  entityType = input.required<'finished' | 'unfinished'>();
  isDraft = computed(() => this.entityType() === 'unfinished');
  entityType$ = toObservable(this.entityType);
  selectedFilterOptions = input<ExploreFilterOption[]>([]);
  selectedFilterOptions$ = toObservable(this.selectedFilterOptions);

  gridItems = viewChildren<ElementRef>('gridItem');

  selectionContainer = viewChild<SelectionContainerComponent>('sc');
  selectionActionsTpl = viewChild.required<TemplateRef<unknown>>('selectionActions');
  actionsTemplateChange = output<TemplateRef<unknown>>();

  selectionService = computed<SelectionService>(
    () => this.selectionContainer()?.selectionService ?? this.#_rootSelectionService,
  );

  singleSelectedEntity = computed(() => this.selectionService().singleSelectedEntity());

  paginator = signal<Pagination>({
    pageCount: Number.POSITIVE_INFINITY,
    pageSize: 24,
    totalItemCount: -1,
    pageIndex: 0,
  });

  entitiesByEntityType = computed(() => {
    const type = this.entityType();
    return type === 'finished' ? this.#account.finishedEntities() : this.#account.draftEntities();
  });

  filteredEntities = computed(() => {
    const userdata = this.#account.user();
    const entities = this.entitiesByEntityType();
    const searchText = this.searchText().trim().toLowerCase();
    const filterOptions = reduceExploreFilterOptions(this.selectedFilterOptions());
    if (!entities) return [];
    const sortOrder = (filterOptions.sortBy as SortOrder[] | undefined)?.at(0) ?? SortOrder.newest;
    return entities
      .filter(entity => {
        if (filterOptions.mediaType) {
          if (!filterOptions.mediaType.includes(entity.mediaType)) return false;
        }
        if (filterOptions.annotation) {
          const withAnnotations = filterOptions.annotation.includes(
            AvailableAnnotationOptions.withAnnotations.value,
          );
          const withoutAnnotations = filterOptions.annotation.includes(
            AvailableAnnotationOptions.withoutAnnotations.value,
          );
          const count = getAnnotationCount(entity);
          if (withAnnotations && withoutAnnotations) {
            // both selected → no-op
          } else {
            if (withAnnotations && count === 0) return false;
            if (withoutAnnotations && count > 0) return false;
          }
        }
        if (filterOptions.access) {
          if (!userdata) return false;
          const userAccess = entity.access.find(u => u._id === userdata._id)?.role;
          if (!userAccess || !filterOptions.access.includes(userAccess)) return false;
        }
        if (filterOptions.misc) {
          if (
            filterOptions.misc.includes(AvailableMiscOptions.downloadable.value) &&
            !entity.__downloadable
          )
            return false;
        }
        if (filterOptions.licence) {
          if (
            !entity.__licenses ||
            !filterOptions.licence.some(l => entity.__licenses?.includes(l))
          )
            return false;
        }
        if (searchText.length > 0) {
          let content = entity.name;
          if (isMetadataEntity(entity.relatedDigitalEntity)) {
            content += entity.relatedDigitalEntity.title;
            content += entity.relatedDigitalEntity.description;
          }
          if (!content.toLowerCase().includes(searchText)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (!sortOrder) return 0;
        switch (sortOrder) {
          case SortOrder.annotations:
            return getAnnotationCount(b) - getAnnotationCount(a);
          case SortOrder.name:
            return (a.__normalizedName || a.name).localeCompare(b.__normalizedName || b.name);
          case SortOrder.popularity:
            return (b.__hits ?? 0) - (a.__hits ?? 0);
          case SortOrder.newest:
            return (b.__createdAt ?? 0) - (a.__createdAt ?? 0);
          default:
            return (b.__hits ?? 0) - (a.__hits ?? 0);
        }
      });
  });

  paginatorEntities = computed(() => {
    const entities = this.filteredEntities();
    const { pageSize, pageIndex } = this.paginator();
    const start = pageSize * pageIndex;
    return entities.slice(start, start + pageSize);
  });

  constructor() {
    effect(() => {
      const entities = this.filteredEntities();
      this.#sidenavOptionsService.setResultCount(entities.length);
      this.paginator.update(paginator => ({
        ...paginator,
        pageIndex: 0,
        pageCount: Math.ceil(entities.length / paginator.pageSize),
        totalItemCount: entities.length,
      }));
    });
  }

  //Single entities
  continueEntityUpload(entity: IEntity) {
    void this.editEntity(entity);
  }

  editViewerSettings(entity: IEntity) {
    this.#helper.editSettingsInViewer(entity);
  }

  async editEntity(entity: IEntity) {
    const resolvedEntity = await this.#backend.getEntity(entity._id);
    return this.#helper.editEntity(resolvedEntity);
  }

  //Multi entities

  openTransferOwnerDialog(entity?: IEntity) {
    const selection = this.selectionService().selectedElements();
    const data = entity ?? (selection.length === 1 ? selection[0] : selection);
    if (!isEntity(data)) return;
    void this.#helper.openTransferOwnershipDialog(data);
  }

  openVisibilityAndAccessDialog(entity?: IEntity) {
    const selection = this.selectionService().selectedElements();
    const data = entity ? [entity] : selection.filter(isEntity);
    this.#helper.editVisibilityAndAccess(data);
    this.selectionService().clearSelection();
  }

  async quickAddToCompilation(entity?: IEntity) {
    const selectedEntities = (() => {
      if (entity) return [entity];
      const selection = this.selectionService().selectedElements();
      if (!selection || selection.length === 0) return [];
      return this.selectionService().selectedElements().filter(isEntity);
    })();

    if (selectedEntities.length === 0) {
      this.#snackbar.showMessage('Please select at least one entity to add to the compilation.', 5);
      return;
    }

    this.#helper
      .addToCompilation(selectedEntities)
      .afterClosed()
      .subscribe(result => {
        if (result?.hasSavedChanges) {
          this.selectionService().clearSelection();
        }
      });
  }

  async singleRemoveEntity(entity: IEntity) {
    const loginData = await this.#helper.confirmWithAuth(
      `Do you really want to delete ${entity.name}?`,
      'k_profile-entities-validate-login-delete-message',
      { name: entity.name },
    );
    if (!loginData) return;
    void this.removeEntity(entity, loginData);
  }

  async multiRemoveEntities() {
    const loginData = await this.#helper.confirmWithAuth(
      `Do you really want to delete these ${this.selectionService().selectedElements().length} items?`,
      'k_profile-entities-validate-login-delete-many-message',
    );
    if (!loginData) return;
    this.selectionService()
      .selectedElements()
      .forEach(entity => {
        if (isEntity(entity)) {
          void this.removeEntity(entity, loginData);
        }
      });

    this.selectionService().clearSelection();
  }

  async removeEntity(
    entity: IEntity,
    loginData: { username: string; password: string } | { ssoReauth: true },
  ) {
    const credentials = 'ssoReauth' in loginData ? undefined : loginData;

    if (this.permission.canDeleteCompletely(entity)) {
      this.#backend
        .deleteRequest(entity._id, 'entity', credentials?.username, credentials?.password)
        .then(() => {
          this.#account.updateTrigger$.next(Collection.entity);
        })
        .catch(e => console.error(e));
    } else {
      this.#backend
        .removeSelfFromAccess('entity', entity._id)
        .then(() => {
          this.#account.updateTrigger$.next(Collection.entity);
        })
        .catch(e => console.error(e));
    }
  }

  //Selection
  isSelected(entity: IEntity): boolean {
    return this.selectionService().isSelected(entity);
  }

  addEntityToSelection(entity: IEntity, event: MouseEvent) {
    if (event.shiftKey) {
      this.selectionService().updateSelectionWithRange(entity, this.paginatorEntities() ?? []);
    } else {
      this.selectionService().updateSelection(entity, event);
      this.selectionService().lastSelectedIndex.set(
        (this.paginatorEntities() ?? []).indexOf(entity),
      );
    }
  }

  changeSelectionOnCheckbox(entity: IEntity) {
    this.selectionService().updateSelection(entity, undefined, true);
  }

  onMouseDown(event: MouseEvent) {
    const target = event.target as HTMLElement;

    const hasSelectionBoxParent = !!target.closest('.selection');
    const hasForbiddenTagName = ['BUTTON', 'INPUT', 'MAT-ICON', 'MAT-MENU-ITEM'].includes(
      target.tagName,
    );
    if (hasSelectionBoxParent || hasForbiddenTagName) {
      return;
    }

    if (!event.shiftKey && !event.ctrlKey) {
      this.selectionService().onMouseDown(event);

      document.addEventListener('mouseup', () => this.onMouseUp(), {
        once: true,
      });
    }
  }

  onMouseMove(event: MouseEvent) {
    this.selectionService().onMouseMove(event);
  }

  onMouseUp() {
    const selectionRect = this.selectionService().getCurrentBoxRect();
    this.selectionService().stopDragging();
    if (!selectionRect) return;

    const user = this.#account.user();
    if (!user?._id) {
      this.#snackbar.showMessage('You must be logged in to select entities.', 5);
      return;
    }

    const entityElementPairs =
      this.paginatorEntities()?.map((element, index) => ({
        element,
        htmlElement: this.gridItems()[index].nativeElement as HTMLElement,
      })) || [];

    this.selectionService().selectElementsInRect(selectionRect, entityElementPairs);
  }

  ngAfterViewInit() {
    this.actionsTemplateChange.emit(this.selectionActionsTpl());
  }
}
