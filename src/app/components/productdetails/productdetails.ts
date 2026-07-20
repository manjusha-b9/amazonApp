import { Component, inject, OnInit } from '@angular/core';
import { Productservice } from '../../services/productservice';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { productmodule } from '../../modules/productmodule';
import { CommonModule } from '@angular/common';
import { Cartservice } from '../../services/cartservice';
import { Orderservice } from '../../services/orderservice';

@Component({
  selector: 'app-productdetails',
  imports: [CommonModule,RouterLink],
  templateUrl: './productdetails.html',
  styleUrl: './productdetails.css',
})
export class Productdetails implements OnInit {
private productservice=inject(Productservice);
private route=inject(ActivatedRoute);
private router=inject(Router);
private cartservice=inject(Cartservice);
private orderservice=inject(Orderservice);
product:productmodule={
   productId: 0,
    name: '',
    category: '',
    description: '',
    price: 0,
    stock: 0,
    image: ''
}
ngOnInit(): void {
    const id=Number(this.route.snapshot.paramMap.get('id'));
    this.productservice.getProductById(id).subscribe({
      next:(data)=>{
        this.product=data;

      },
      error:(err)=>console.log(err)
    })
}
buyNow(product: productmodule) {

  const user = JSON.parse(localStorage.getItem('user')!);

  const order = {
    userId: user.userId,
    productId: product.productId,
    productName: product.name,
    quantity: 1,
    totalPrice: product.price
  };

  this.orderservice.placeOrder(order).subscribe({
    next: () => {
      alert("Order Placed Successfully");
      this.router.navigate(['/order']);
    },
    error: (err) => {
      console.log(err);
    }
  });

}
addToCart(product:productmodule){
  const user = JSON.parse(localStorage.getItem('user')!);
   const cart = {
    userId: user.userId,
    productId: product.productId,
    productName: product.name,
    price: product.price,
    quantity: 1,
    total: product.price
  };
  this.cartservice.addTocart(cart).subscribe({
    next:()=>{
     
      alert("product added to cart");
    },
    error:(err)=>{
      console.log(err);
    }
  })

}
}
