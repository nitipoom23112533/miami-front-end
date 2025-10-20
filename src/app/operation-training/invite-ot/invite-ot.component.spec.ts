import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InviteOtComponent } from './invite-ot.component';

describe('InviteOtComponent', () => {
  let component: InviteOtComponent;
  let fixture: ComponentFixture<InviteOtComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InviteOtComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InviteOtComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
