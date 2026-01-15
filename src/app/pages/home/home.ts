import { Component } from '@angular/core';
import { Card } from '../../shared/components/card/card';
import { Title } from '../../shared/components/title/title';

@Component({
  selector: 'app-home',
  imports: [Card, Title],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

}
