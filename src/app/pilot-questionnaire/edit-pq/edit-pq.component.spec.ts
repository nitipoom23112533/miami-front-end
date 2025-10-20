import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditPqComponent } from './edit-pq.component';

describe('EditPqComponent', () => {
  let component: EditPqComponent;
  let fixture: ComponentFixture<EditPqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditPqComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditPqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
