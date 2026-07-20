import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { cartmodule } from '../modules/cartmodule';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Cartservice {
  private http=inject(HttpClient);
  private apiUrl='http://localhost:3000/cart';

  addTocart(cart:cartmodule):Observable<cartmodule[]>{
    return this.http.post<cartmodule[]>(`${this.apiUrl}/add`,cart);
  }
  getCart(userId:number):Observable<cartmodule[]>{
    return this.http.get<cartmodule[]>(`${this.apiUrl}/${userId}`)
  }
  deleteCart(cartdId:number):Observable<cartmodule>{
    return this.http.delete<cartmodule>(`${this.apiUrl}/delete/${cartdId}`)
  }
  updateCart(cartId: number, quantity: number, total: number):Observable<cartmodule> {
  return this.http.put<cartmodule>(
    `${this.apiUrl}/cart/update/${cartId}`,
    {
      quantity,
      total
    }
  );
}

}
