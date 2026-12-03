import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DiemDanhAnTrua } from './diem-danh-an-trua';

describe('DiemDanhAnTrua', () => {
  let component: DiemDanhAnTrua;
  let fixture: ComponentFixture<DiemDanhAnTrua>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiemDanhAnTrua],
    }).compileComponents();

    fixture = TestBed.createComponent(DiemDanhAnTrua);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
