import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatdilogboxComponent } from './matdilogbox.component';

describe('MatdilogboxComponent', () => {
  let component: MatdilogboxComponent;
  let fixture: ComponentFixture<MatdilogboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MatdilogboxComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MatdilogboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
