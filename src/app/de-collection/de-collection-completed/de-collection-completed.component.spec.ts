import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeCollectionCompletedComponent } from './de-collection-completed.component';

describe('DeCollectionCompletedComponent', () => {
  let component: DeCollectionCompletedComponent;
  let fixture: ComponentFixture<DeCollectionCompletedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeCollectionCompletedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeCollectionCompletedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
