import { Component } from '@angular/core';
import { FluentPipe } from 'src/app/pipes/fluent.pipe';

@Component({
  selector: 'app-notfound',
  templateUrl: './notfound.component.html',
  styleUrls: ['./notfound.component.scss'],
  imports: [FluentPipe],
})
export class NotFoundComponent {}
