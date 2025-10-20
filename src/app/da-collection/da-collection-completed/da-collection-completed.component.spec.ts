import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DaCollectionCompletedComponent } from './da-collection-completed.component';

describe('DaCollectionCompletedComponent', () => {
  let component: DaCollectionCompletedComponent;
  let fixture: ComponentFixture<DaCollectionCompletedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DaCollectionCompletedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DaCollectionCompletedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
