import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { Task1BoxComponent } from './pages/task1-box/task1-box.component';
import { Task2FadeComponent } from './pages/task2-fade/task2-fade.component';
import { Task3PanelComponent } from './pages/task3-panel/task3-panel.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'task1', component: Task1BoxComponent },
  { path: 'task2', component: Task2FadeComponent },
  { path: 'task3', component: Task3PanelComponent },
];
