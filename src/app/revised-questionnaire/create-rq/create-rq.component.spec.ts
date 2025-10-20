import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateRqComponent } from './create-rq.component';

describe('CreateRqComponent', () => {
  let component: CreateRqComponent;
  let fixture: ComponentFixture<CreateRqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateRqComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateRqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
