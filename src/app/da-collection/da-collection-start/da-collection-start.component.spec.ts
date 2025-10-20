import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DaCollectionStartComponent } from './da-collection-start.component';

describe('DaCollectionStartComponent', () => {
  let component: DaCollectionStartComponent;
  let fixture: ComponentFixture<DaCollectionStartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DaCollectionStartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DaCollectionStartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
