import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateQaqcComponent } from './create-qaqc.component';

describe('CreateQaqcComponent', () => {
  let component: CreateQaqcComponent;
  let fixture: ComponentFixture<CreateQaqcComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateQaqcComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateQaqcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
