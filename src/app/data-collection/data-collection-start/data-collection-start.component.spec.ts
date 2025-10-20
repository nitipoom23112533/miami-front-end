import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataCollectionStartComponent } from './data-collection-start.component';

describe('DataCollectionStartComponent', () => {
  let component: DataCollectionStartComponent;
  let fixture: ComponentFixture<DataCollectionStartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataCollectionStartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataCollectionStartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
