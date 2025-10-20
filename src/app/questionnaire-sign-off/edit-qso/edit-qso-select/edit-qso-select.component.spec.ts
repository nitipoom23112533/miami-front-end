import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditQsoSelectComponent } from './edit-qso-select.component';

describe('EditQsoSelectComponent', () => {
  let component: EditQsoSelectComponent;
  let fixture: ComponentFixture<EditQsoSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditQsoSelectComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditQsoSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
