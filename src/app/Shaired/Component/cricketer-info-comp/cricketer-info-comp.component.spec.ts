import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CricketerInfoCompComponent } from './cricketer-info-comp.component';

describe('CricketerInfoCompComponent', () => {
  let component: CricketerInfoCompComponent;
  let fixture: ComponentFixture<CricketerInfoCompComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CricketerInfoCompComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CricketerInfoCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
