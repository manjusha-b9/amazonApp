import { Component, inject, OnInit } from '@angular/core';
import { Orderservice } from '../../services/orderservice';
import { ordermodule } from '../../modules/ordermodule';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-order',
  imports: [CommonModule,RouterLink],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order implements OnInit {
private orderservice=inject(Orderservice)
orders:ordermodule[]=[];

ngOnInit(): void {
    this.loadOrders();
  
  
}
loadOrders(){
this.orderservice.getOrders().subscribe({
  next:(res:ordermodule[])=>{
    const user=JSON.parse(localStorage.getItem('user')!);
    this.orders=res.filter(x=>x.userId===user.userId);
  },
  error:(err)=>{
    console.error('failed to load order',err)
  }
});
}

}
