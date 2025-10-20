import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDetailOtComponent } from './edit-detail-ot.component';

describe('EditDetailOtComponent', () => {
  let component: EditDetailOtComponent;
  let fixture: ComponentFixture<EditDetailOtComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditDetailOtComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditDetailOtComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
