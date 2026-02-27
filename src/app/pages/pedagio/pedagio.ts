import { Component, output } from '@angular/core';
import { Title } from '../../shared/components/title/title';
import { Card } from '../../shared/components/card/card';

@Component({
  selector: 'app-pedagio',
  imports: [Title, Card],
  templateUrl: './pedagio.html',
  styleUrl: './pedagio.scss',
})
export class Pedagio {
  onButtonClick = output<any>();

  handleClick(label: string) {
    this.onButtonClick.emit({
      label,
      source: 'pedagio',
      timestamp: new Date(),
    });
  }
}
