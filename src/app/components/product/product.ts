import { Component, inject, OnInit } from '@angular/core';
import { Productservice } from '../../services/productservice';
import { productmodule } from '../../modules/productmodule';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Cartservice } from '../../services/cartservice';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  imports: [CommonModule,RouterLink,FormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit{
  private productservice=inject(Productservice);
  private cartservice=inject(Cartservice);
  products:productmodule[]=[];
  filteredProducts:productmodule[]=[];
  searchText='';
  selectedCategory='All';
  categories:string[]=[];

ngOnInit(): void {
    this.productservice.getproducts().subscribe(
      {
        next:(data:productmodule[])=>{
        this.products=data;
        this.filteredProducts=data;
        this.categories=[
          "All",...new Set(data.map(p=>p.category))
        ];
        },
        error:(err)=>{
          console.error(err);
        }
      }
    );
}
searchProducts(){
  this.filteredproducts();
}
filterCategory(){
  this.filteredproducts();

}

filteredproducts(){
this.filteredProducts=this.products.filter(product=>{
   const search =
        product.name.toLowerCase().includes(this.searchText.toLowerCase());

      const category =
        this.selectedCategory === 'All' ||
        product.category === this.selectedCategory;

      return search && category;
})
}
addToCart(product: productmodule) {

  const userData = JSON.parse(localStorage.getItem('user')!);
  if (!userData) {
    alert('Please login first');
    return;
  }
  const user = JSON.parse(userData);
  const cart = {
    userId: user.userId,
    productId: product.productId,
    productName: product.name,
    price: product.price,
    quantity: 1,
    total: product.price
  };

  this.cartservice.addTocart(cart).subscribe({
    next: () => {
      alert('Product Added Successfully');
    },
    error: (err) => {
      console.log(err);
    }
  });

}
}
