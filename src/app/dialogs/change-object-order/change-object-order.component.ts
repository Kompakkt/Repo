import { Component, inject, signal } from '@angular/core';
import { DragDropModule, type CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { IEntity, isEntity } from '@kompakkt/common';
import { GridElementComponent } from 'src/app/components/grid-element/grid-element.component';
import { FluentPipe } from 'src/app/pipes/fluent.pipe';
import { BackendService } from 'src/app/services/backend.service';
import { SnackbarService } from 'src/app/services/snackbar.service';

export type ChangeObjectOrderData = { compilationId: string };

export type ChangeObjectOrderResult = { orderedEntityIds: string[] };

@Component({
  selector: 'app-change-object-order',
  imports: [
    DragDropModule,
    GridElementComponent,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    FluentPipe,
  ],
  templateUrl: './change-object-order.component.html',
  styleUrl: './change-object-order.component.scss',
})
export class ChangeObjectOrderComponent {
  #dialogRef =
    inject<MatDialogRef<ChangeObjectOrderComponent, ChangeObjectOrderResult>>(MatDialogRef);
  #backend = inject(BackendService);
  #snackbar = inject(SnackbarService);

  compilationId = '';
  compilationName = signal('');
  entities = signal<IEntity[]>([]);
  loading = signal(true);
  saving = signal(false);

  constructor() {
    const data = inject<ChangeObjectOrderData>(MAT_DIALOG_DATA);
    void this.#loadCompilation(data.compilationId);
  }

  async #loadCompilation(compilationId: string) {
    const compilation = await this.#backend.getCompilation(compilationId).catch(() => null);
    if (!compilation) {
      this.#snackbar.showMessage('Compilation not found', 5);
      this.#dialogRef.close();
      return;
    }
    this.compilationId = compilationId;
    this.compilationName.set(compilation.name);
    this.entities.set(Object.values(compilation.entities).filter(isEntity));
    this.loading.set(false);
  }

  drop(event: CdkDragDrop<IEntity[]>) {
    const entities = [...this.entities()];
    moveItemInArray(entities, event.previousIndex, event.currentIndex);
    this.entities.set(entities);
  }

  async save() {
    if (!this.compilationId) return;
    this.saving.set(true);

    const orderedEntityIds = this.entities().map(entity => entity._id);
    const result = await this.#backend
      .reorderEntitiesInCompilation({ compilationId: this.compilationId, orderedEntityIds })
      .catch(err => {
        console.error('Failed to reorder entities in compilation', err);
        this.#snackbar.showMessage('Failed to change object order', 5);
        return null;
      });

    this.saving.set(false);
    if (result) this.#dialogRef.close({ orderedEntityIds });
  }
}
