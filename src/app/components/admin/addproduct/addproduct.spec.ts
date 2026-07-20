import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Addproduct } from './addproduct';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

describe('Addproduct', () => {
  let component: Addproduct;
  let fixture: ComponentFixture<Addproduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Addproduct],providers:[provideHttpClient() ,provideHttpClientTesting()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Addproduct);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
