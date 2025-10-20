import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditQaqcComponent } from './edit-qaqc.component';

describe('EditQaqcComponent', () => {
  let component: EditQaqcComponent;
  let fixture: ComponentFixture<EditQaqcComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditQaqcComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditQaqcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
