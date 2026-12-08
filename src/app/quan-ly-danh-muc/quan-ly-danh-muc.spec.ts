import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuanLyDanhMuc } from './quan-ly-danh-muc';

describe('QuanLyDanhMuc', () => {
  let component: QuanLyDanhMuc;
  let fixture: ComponentFixture<QuanLyDanhMuc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuanLyDanhMuc],
    }).compileComponents();

    fixture = TestBed.createComponent(QuanLyDanhMuc);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
