import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InformPqComponent } from './inform-pq.component';

describe('InformPqComponent', () => {
  let component: InformPqComponent;
  let fixture: ComponentFixture<InformPqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InformPqComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InformPqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
