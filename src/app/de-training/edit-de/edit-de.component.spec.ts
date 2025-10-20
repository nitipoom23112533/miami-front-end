import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDeComponent } from './edit-de.component';

describe('EditDeComponent', () => {
  let component: EditDeComponent;
  let fixture: ComponentFixture<EditDeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditDeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditDeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
