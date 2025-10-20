import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditQsoComponent } from './edit-qso.component';

describe('EditQsoComponent', () => {
  let component: EditQsoComponent;
  let fixture: ComponentFixture<EditQsoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditQsoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditQsoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
