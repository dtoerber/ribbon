import { Component, ChangeDetectionStrategy, signal } from '@angular/core';

interface Item {
  id: number;
  color: string;
  leaving?: boolean;
  first?: boolean;
}

function randomColor(): string {
  return `hsl(${Math.floor(Math.random() * 360)}, 70%, 60%)`;
}

const MAX_ITEMS = 9;
const SLIDE_DURATION_MS = 300;

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly items = signal<Item[]>([]);

  private nextId = 0;

  protected addItem(): void {
    const first = this.items().length === 0;
    const newItem: Item = { id: this.nextId++, color: randomColor(), first };

    if (this.items().length >= MAX_ITEMS) {
      this.items.update((items) => [{ ...items[0], leaving: true }, ...items.slice(1), newItem]);
      setTimeout(() => {
        this.items.update((items) => items.filter((item) => !item.leaving));
      }, SLIDE_DURATION_MS);
    } else {
      this.items.update((items) => [...items, newItem]);
    }
  }
}
