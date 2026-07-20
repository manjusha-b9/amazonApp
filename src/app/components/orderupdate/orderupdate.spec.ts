import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Orderupdate } from './orderupdate';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';

describe('Orderupdate', () => {
  let component: Orderupdate;
  let fixture: ComponentFixture<Orderupdate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Orderupdate],
      providers:[provideHttpClient() ,provideHttpClientTesting(),{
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

    fixture = TestBed.createComponent(Orderupdate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
