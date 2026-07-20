import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Product } from './product';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';

describe('Product', () => {
  let component: Product;
  let fixture: ComponentFixture<Product>;

  beforeEach(async () => {

  localStorage.setItem(
    'user',
    JSON.stringify({
      userId: 1,
      name: 'Test User'
    })
  );
    await TestBed.configureTestingModule({
      imports: [Product],
      providers:[provideHttpClient(),provideHttpClientTesting(),provideRouter([]),
        {
        provide:ActivatedRoute,
        useValue: {
            snapshot: {
              paramMap:convertToParamMap({ id: '1' })
                
              
            }
          }
      }]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Product);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
