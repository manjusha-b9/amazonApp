import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Editproduct } from './editproduct';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';

describe('Editproduct', () => {
  let component: Editproduct;
  let fixture: ComponentFixture<Editproduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Editproduct],providers:[provideHttpClient() ,
        provideHttpClientTesting(),provideRouter([]),{
        provide:ActivatedRoute,
        useValue: {
            snapshot: {
              paramMap:convertToParamMap({ id: '1' })
                
              
            }
          }
      }
        
      
        
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Editproduct);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
