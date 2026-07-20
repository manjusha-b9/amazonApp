import { Component, inject } from '@angular/core';
import { Productservice } from '../../../services/productservice';
import { Router } from '@angular/router';
import { productmodule } from '../../../modules/productmodule';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-addproduct',
  imports: [CommonModule,FormsModule],
  templateUrl: './addproduct.html',
  styleUrl: './addproduct.css',
})
export class Addproduct {
private productService = inject(Productservice);
  private router = inject(Router);
   product: productmodule = {
    productId: 0,
    name: '',
    category: '',
    description: '',
    price: 0,
    stock: 0,
    image: ''
  };
addProduct() {
    this.productService.addProduct(this.product).subscribe({
      next: () => {
        alert('Product Added Successfully');
        this.router.navigate(['/listproducts']);
      },
      error: (err) => console.error(err)
    });
  }


}
