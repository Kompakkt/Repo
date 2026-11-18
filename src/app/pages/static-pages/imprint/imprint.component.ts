import { Component, OnInit, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ExtenderSlotDirective } from 'src/app/directives/extender-slot.directive';
import { FluentPipe } from 'src/app/pipes/fluent.pipe';

@Component({
  selector: 'app-imprint',
  templateUrl: './imprint.component.html',
  styleUrls: ['./imprint.component.scss'],
  imports: [ExtenderSlotDirective],
})
export class ImprintComponent implements OnInit {
  #FluentPipe = inject(FluentPipe);
  #titleService = inject(Title);
  #metaService = inject(Meta);

  ngOnInit() {
    this.#titleService.setTitle('Kompakkt – ' + this.#FluentPipe.transform('Imprint'));
    this.#metaService.updateTag({
      name: 'description',
      content: 'Kompakkt imprint.',
    });
  }
}
