import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CancelDeComponent } from './cancel-de.component';

describe('CancelDeComponent', () => {
  let component: CancelDeComponent;
  let fixture: ComponentFixture<CancelDeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CancelDeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CancelDeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
