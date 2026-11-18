import { Component, effect, input, output, signal } from '@angular/core';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatIconModule } from '@angular/material/icon';
import { FluentPipe } from 'src/app/pipes/fluent.pipe';

@Component({
  selector: 'app-search-bar',
  imports: [MatIconModule, FluentPipe, MatAutocompleteModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss',
})
export class SearchBarComponent {
  suggestions = input<string[]>([]);
  popularSuggestions = input<string[]>([]);
  initialValue = input<string>('');
  searchText = signal<string>('');

  searchTextChanged = output<string>();

  constructor() {
    let setInitialRef = effect(() => {
      this.searchText.set(this.initialValue());
      setInitialRef.destroy();
    });

    effect(() => {
      this.searchTextChanged.emit(this.searchText());
    });
  }
}
