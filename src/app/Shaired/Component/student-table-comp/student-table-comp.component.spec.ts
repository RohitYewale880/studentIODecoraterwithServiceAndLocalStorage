import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentTableCompComponent } from './student-table-comp.component';

describe('StudentTableCompComponent', () => {
  let component: StudentTableCompComponent;
  let fixture: ComponentFixture<StudentTableCompComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StudentTableCompComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentTableCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
