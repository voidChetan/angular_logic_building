import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidePanleCrud } from './side-panle-crud';

describe('SidePanleCrud', () => {
  let component: SidePanleCrud;
  let fixture: ComponentFixture<SidePanleCrud>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidePanleCrud],
    }).compileComponents();

    fixture = TestBed.createComponent(SidePanleCrud);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
