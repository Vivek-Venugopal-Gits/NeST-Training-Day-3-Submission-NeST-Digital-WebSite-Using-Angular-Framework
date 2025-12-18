import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InternpolationExample } from './internpolation-example';

describe('InternpolationExample', () => {
  let component: InternpolationExample;
  let fixture: ComponentFixture<InternpolationExample>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InternpolationExample]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InternpolationExample);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
