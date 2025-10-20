import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataCollectionCompletedComponent } from './data-collection-completed.component';

describe('DataCollectionCompletedComponent', () => {
  let component: DataCollectionCompletedComponent;
  let fixture: ComponentFixture<DataCollectionCompletedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataCollectionCompletedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataCollectionCompletedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
