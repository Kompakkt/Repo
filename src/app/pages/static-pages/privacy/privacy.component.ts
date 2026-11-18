import { Component, OnInit, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { FluentPipe } from 'src/app/pipes/fluent.pipe';
import { ExtenderSlotDirective } from 'src/app/directives/extender-slot.directive';

@Component({
  selector: 'app-privacy',
  templateUrl: './privacy.component.html',
  styleUrls: ['./privacy.component.scss'],
  imports: [ExtenderSlotDirective, FluentPipe],
})
export class PrivacyComponent implements OnInit {
  #titleService = inject(Title);
  #metaService = inject(Meta);

  ngOnInit() {
    this.#titleService.setTitle('Kompakkt – Privacy');
    this.#metaService.updateTag({ name: 'description', content: 'Kompakkt privacy.' });
  }
}
