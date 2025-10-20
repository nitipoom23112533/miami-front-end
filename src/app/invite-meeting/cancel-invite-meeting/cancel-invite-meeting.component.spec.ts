import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CancelInviteMeetingComponent } from './cancel-invite-meeting.component';

describe('CancelInviteMeetingComponent', () => {
  let component: CancelInviteMeetingComponent;
  let fixture: ComponentFixture<CancelInviteMeetingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CancelInviteMeetingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CancelInviteMeetingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
