import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CricketerDashboardCompComponent } from './cricketer-dashboard-comp.component';

describe('CricketerDashboardCompComponent', () => {
  let component: CricketerDashboardCompComponent;
  let fixture: ComponentFixture<CricketerDashboardCompComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CricketerDashboardCompComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CricketerDashboardCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
