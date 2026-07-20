import { TestBed } from '@angular/core/testing';

import { Cartservice } from './cartservice';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';


describe('Cartservice', () => {
  let service: Cartservice;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers:[provideHttpClient() ,provideHttpClientTesting()]
    });
    service = TestBed.inject(Cartservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
