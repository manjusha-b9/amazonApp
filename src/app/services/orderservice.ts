import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ordermodule } from '../modules/ordermodule';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Orderservice {
  private http=inject(HttpClient);
  private apiUrl='http://localhost:3000/orders';
  getOrders():Observable<ordermodule[]>{
    return this.http.get<ordermodule[]>(this.apiUrl);
  }
    placeOrder(order:ordermodule){
    return this.http.post(`${this.apiUrl}/order`,order);

  }
   cancelOrder(orderId:number){
    return this.http.put(`${this.apiUrl}/cancel/${orderId}`,{});
  }
    getOrderStatus(orderId: number): Observable<ordermodule> {
    return this.http.get<ordermodule>(`${this.apiUrl}/status/${orderId}`);
  }

  updateOrderStatus(orderId: number, status: string) {
    return this.http.put(`${this.apiUrl}/status/${orderId}`, { status });
  }
}
