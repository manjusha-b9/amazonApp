import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { productmodule } from '../modules/productmodule';

@Injectable({
  providedIn: 'root',
})
export class Productservice {
  private api='http://localhost:3000/products';
  private http=inject(HttpClient);
  getproducts():Observable<productmodule[]>{
    return this.http.get<productmodule[]>(this.api)
  }
getProductById(id: number) :Observable<productmodule>{
  return this.http.get<productmodule>(`${this.api}/${id}`);
}
addProduct(product:productmodule):Observable<productmodule>{
  return this.http.post<productmodule>(`${this.api}/add`,product)
}

updateProduct(id: number, product: productmodule) :Observable<productmodule[]>{
  return this.http.put<productmodule[]>(`${this.api}/update/${id}`, product);
}

deleteProduct(id: number) :Observable<productmodule[]>{
  return this.http.delete<productmodule[]>(`${this.api}/delete/${id}`);
}
  
}
