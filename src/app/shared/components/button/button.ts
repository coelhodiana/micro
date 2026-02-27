import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {
  label = input<string>('');
  onClick = output<string>();

  handleClick() {
    this.onClick.emit(this.label());
  }
}
