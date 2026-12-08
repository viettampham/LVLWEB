import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DocumentCtpat } from './document-ctpat';

describe('DocumentCtpat', () => {
  let component: DocumentCtpat;
  let fixture: ComponentFixture<DocumentCtpat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocumentCtpat],
    }).compileComponents();

    fixture = TestBed.createComponent(DocumentCtpat);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
