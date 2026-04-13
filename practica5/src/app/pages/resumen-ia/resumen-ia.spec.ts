import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ResumenIA } from './resumen-ia';

describe('ResumenIA', () => {
  let component: ResumenIA;
  let fixture: ComponentFixture<ResumenIA>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResumenIA]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResumenIA);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});