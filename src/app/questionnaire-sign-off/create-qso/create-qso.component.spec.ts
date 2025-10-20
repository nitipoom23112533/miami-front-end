import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateQsoComponent } from './create-qso.component';

describe('CreateQsoComponent', () => {
  let component: CreateQsoComponent;
  let fixture: ComponentFixture<CreateQsoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateQsoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateQsoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
