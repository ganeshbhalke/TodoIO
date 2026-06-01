import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoGaniiComponent } from './todo-ganii.component';

describe('TodoGaniiComponent', () => {
  let component: TodoGaniiComponent;
  let fixture: ComponentFixture<TodoGaniiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TodoGaniiComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoGaniiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
