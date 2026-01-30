import { Component } from '@angular/core';
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-task1-box',
  standalone: true,
  imports: [],
  templateUrl: './task1-box.component.html',
  styleUrl: './task1-box.component.scss',
  animations: [
    trigger('boxState', [
      state('small', style({
        width: '120px',
        height: '120px',
        backgroundColor: '#4facfe',
        transform: 'scale(1)'
      })),
      state('large', style({
        width: '280px',
        height: '280px',
        backgroundColor: '#ff9f43',
        transform: 'scale(1)'
      })),
      transition('small <=> large', animate('400ms ease-in-out'))
    ])
  ]
})
export class Task1BoxComponent {
  state: 'small' | 'large' = 'small';

  toggleBox() {
    this.state = this.state === 'small' ? 'large' : 'small';
  }
}
