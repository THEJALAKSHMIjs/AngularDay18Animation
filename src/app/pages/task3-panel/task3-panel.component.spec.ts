import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Task3PanelComponent } from './task3-panel.component';

describe('Task3PanelComponent', () => {
  let component: Task3PanelComponent;
  let fixture: ComponentFixture<Task3PanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Task3PanelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Task3PanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
