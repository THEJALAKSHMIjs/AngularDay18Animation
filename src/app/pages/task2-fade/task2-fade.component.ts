import { Component } from '@angular/core';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-task2-fade',
  standalone: true,
  imports: [],
  templateUrl: './task2-fade.component.html',
  styleUrl: './task2-fade.component.scss',
  animations: [
    trigger('fadeAnimation', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms ease-in', style({ opacity: 1 }))
      ]),
      transition(':leave', [
        animate('300ms ease-out', style({ opacity: 0 }))
      ])
    ])
  ]
})
export class Task2FadeComponent {
  showParagraph = false;

  toggleParagraph() {
    this.showParagraph = !this.showParagraph;
  }
}
