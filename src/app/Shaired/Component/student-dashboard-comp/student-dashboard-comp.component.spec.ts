import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentDashboardCompComponent } from './student-dashboard-comp.component';

describe('StudentDashboardCompComponent', () => {
  let component: StudentDashboardCompComponent;
  let fixture: ComponentFixture<StudentDashboardCompComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StudentDashboardCompComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentDashboardCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
