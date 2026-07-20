import { Component, inject, OnInit } from '@angular/core';
import { Cartservice } from '../../services/cartservice';
import { cartmodule } from '../../modules/cartmodule';
import { Router } from '@angular/router';
import { Orderservice } from '../../services/orderservice';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
private cartservice=inject(Cartservice);
cartItems:cartmodule[]=[];
private router=inject(Router);
private orderservice=inject(Orderservice)

ngOnInit():void{
  const user=JSON.parse(localStorage.getItem('user')!);
  this.cartservice.getCart(user.userId).subscribe({
    next:(res)=>{
       console.log("Cart Response:", res);
    console.log("First Item:", res[0]);
    console.log("CartId:", res[0]?.cartId);
      this.cartItems=res;
    }
  })
}
 delete(cartId: number) {

    this.cartservice.deleteCart(cartId).subscribe({
      next: () => {
        this.cartItems = this.cartItems.filter(
          x => x.cartId !== cartId
        );
      }
    });

  }
getGrandTotal(): number {
    return this.cartItems.reduce(
      (sum, item) => sum + item.total,
      0
    );
  }

  increase(item: cartmodule) {

  item.quantity += 1;
  item.total = item.quantity * item.price;

  this.cartservice.updateCart(
    item.cartId!,
    item.quantity,
    item.total
  ).subscribe();

}

decrease(item: cartmodule) {

  if (item.quantity > 1) {

    item.quantity -= 1;
    item.total = item.quantity * item.price;

    this.cartservice.updateCart(
      item.cartId!,
      item.quantity,
      item.total
    ).subscribe();

  }

}
buy(item: cartmodule) {

  const order = {
    userId: item.userId,
    productId: item.productId,
    productName: item.productName,
    quantity: item.quantity,
    totalPrice: item.total
  };

  this.orderservice.placeOrder(order).subscribe({

    next: () => {

      alert("Order Placed Successfully");

      this.delete(item.cartId!);

    },

    error: (err) => {
      console.log(err);
    }

  });

}
buyAll() {

  for (const item of this.cartItems) {

    console.log("Cart Item:", item);
    console.log("Cart Id:", item.cartId);

    const order = {
      userId: item.userId,
      productId: item.productId,
      productName: item.productName,
      quantity: item.quantity,
      totalPrice: item.total
    };

    this.orderservice.placeOrder(order).subscribe({
      next: () => {
        this.delete(item.cartId!);
      }
    });

  }

}
}
