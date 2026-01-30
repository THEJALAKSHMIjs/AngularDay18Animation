import { Component } from '@angular/core';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-task3-panel',
  standalone: true,
  imports: [],
  templateUrl: './task3-panel.component.html',
  styleUrl: './task3-panel.component.scss',
  animations: [
    trigger('sidePanelAnimation', [
      transition(':enter', [
        style({ transform: 'translateX(-100%)' }),
        animate('400ms ease-out', style({ transform: 'translateX(0%)' }))
      ]),
      transition(':leave', [
        animate('400ms ease-in', style({ transform: 'translateX(-100%)' }))
      ])
    ])
  ]
})
export class Task3PanelComponent {
  isPanelVisible = false;

  openPanel() {
    this.isPanelVisible = true;
  }

  closePanel() {
    this.isPanelVisible = false;
  }

  togglePanel() {
    this.isPanelVisible = !this.isPanelVisible;
  }
}
