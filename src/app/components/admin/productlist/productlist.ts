import { Component, inject, OnInit } from '@angular/core';
import { Productservice } from '../../../services/productservice';
import { productmodule } from '../../../modules/productmodule';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-productlist',
  imports: [CommonModule,RouterLink],
  templateUrl: './productlist.html',
  styleUrl: './productlist.css',
})
export class Productlist implements OnInit {
private productservice=inject(Productservice);
products:productmodule[]=[];

ngOnInit(): void {
    this.loadProducts();
}

loadProducts(){
this.productservice.getproducts().subscribe({
  next:(data)=>{
    this.products=data;
  },
  error:(err)=>console.error(err)
});
}

deleteProduct(id:number){
  this.productservice.deleteProduct(id).subscribe({
    next:()=>{
      alert("product deleted successfully");
      this.loadProducts();
    },
    error:(err)=>console.error(err)
  })
}
}
