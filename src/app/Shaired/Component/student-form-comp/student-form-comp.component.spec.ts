import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentFormCompComponent } from './student-form-comp.component';

describe('StudentFormCompComponent', () => {
  let component: StudentFormCompComponent;
  let fixture: ComponentFixture<StudentFormCompComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StudentFormCompComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentFormCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
