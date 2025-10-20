import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateDeComponent } from './create-de.component';

describe('CreateDeComponent', () => {
  let component: CreateDeComponent;
  let fixture: ComponentFixture<CreateDeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateDeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateDeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
