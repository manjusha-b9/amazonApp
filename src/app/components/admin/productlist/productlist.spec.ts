import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Productlist } from './productlist';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';

describe('Productlist', () => {
  let component: Productlist;
  let fixture: ComponentFixture<Productlist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Productlist],providers:[provideHttpClient() ,provideHttpClientTesting(),{
        provide:ActivatedRoute,
        useValue: {
            snapshot: {
              paramMap:convertToParamMap({ id: '1' })
                
              
            }
          }
      }]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Productlist);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
