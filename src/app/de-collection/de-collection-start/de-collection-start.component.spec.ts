import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeCollectionStartComponent } from './de-collection-start.component';

describe('DeCollectionStartComponent', () => {
  let component: DeCollectionStartComponent;
  let fixture: ComponentFixture<DeCollectionStartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeCollectionStartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeCollectionStartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
