import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditQaqcDetailComponent } from './edit-qaqc-detail.component';

describe('EditQaqcDetailComponent', () => {
  let component: EditQaqcDetailComponent;
  let fixture: ComponentFixture<EditQaqcDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditQaqcDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditQaqcDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
