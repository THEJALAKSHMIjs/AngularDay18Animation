import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Task1BoxComponent } from './task1-box.component';

describe('Task1BoxComponent', () => {
  let component: Task1BoxComponent;
  let fixture: ComponentFixture<Task1BoxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Task1BoxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Task1BoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
