import { TestBed } from '@angular/core/testing';

import { Userservice } from './userservice';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

describe('Userservice', () => {
  let service: Userservice;

  beforeEach(() => {
    TestBed.configureTestingModule({providers:[provideHttpClient() ,provideHttpClientTesting()]});
    service = TestBed.inject(Userservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
