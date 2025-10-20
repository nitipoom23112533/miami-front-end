import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDeDetailComponent } from './edit-de-detail.component';

describe('EditDeDetailComponent', () => {
  let component: EditDeDetailComponent;
  let fixture: ComponentFixture<EditDeDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditDeDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditDeDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
