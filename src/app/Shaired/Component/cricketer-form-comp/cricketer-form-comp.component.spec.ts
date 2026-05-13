import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CricketerFormCompComponent } from './cricketer-form-comp.component';

describe('CricketerFormCompComponent', () => {
  let component: CricketerFormCompComponent;
  let fixture: ComponentFixture<CricketerFormCompComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CricketerFormCompComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CricketerFormCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
