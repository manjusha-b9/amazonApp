import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Registor } from './registor';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

describe('Registor', () => {
  let component: Registor;
  let fixture: ComponentFixture<Registor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Registor],providers:[provideHttpClient(),provideHttpClientTesting()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Registor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
