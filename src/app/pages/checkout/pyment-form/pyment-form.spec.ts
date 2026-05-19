import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PymentForm } from './pyment-form';

describe('PymentForm', () => {
  let component: PymentForm;
  let fixture: ComponentFixture<PymentForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PymentForm],
    }).compileComponents();

    fixture = TestBed.createComponent(PymentForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
