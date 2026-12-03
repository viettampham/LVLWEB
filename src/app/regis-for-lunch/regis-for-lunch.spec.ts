import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisForLunch } from './regis-for-lunch';

describe('RegisForLunch', () => {
  let component: RegisForLunch;
  let fixture: ComponentFixture<RegisForLunch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisForLunch],
    }).compileComponents();

    fixture = TestBed.createComponent(RegisForLunch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
