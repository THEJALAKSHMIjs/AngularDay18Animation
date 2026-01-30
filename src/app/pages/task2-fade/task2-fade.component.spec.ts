import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Task2FadeComponent } from './task2-fade.component';

describe('Task2FadeComponent', () => {
  let component: Task2FadeComponent;
  let fixture: ComponentFixture<Task2FadeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Task2FadeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Task2FadeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
