import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditInviteMeetingComponent } from './edit-invite-meeting.component';

describe('EditInviteMeetingComponent', () => {
  let component: EditInviteMeetingComponent;
  let fixture: ComponentFixture<EditInviteMeetingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditInviteMeetingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditInviteMeetingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
