import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditQsoInsertComponent } from './edit-qso-insert.component';

describe('EditQsoInsertComponent', () => {
  let component: EditQsoInsertComponent;
  let fixture: ComponentFixture<EditQsoInsertComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditQsoInsertComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditQsoInsertComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
