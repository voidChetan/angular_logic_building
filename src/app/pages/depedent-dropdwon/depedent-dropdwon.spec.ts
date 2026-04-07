import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepedentDropdwon } from './depedent-dropdwon';

describe('DepedentDropdwon', () => {
  let component: DepedentDropdwon;
  let fixture: ComponentFixture<DepedentDropdwon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepedentDropdwon],
    }).compileComponents();

    fixture = TestBed.createComponent(DepedentDropdwon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
