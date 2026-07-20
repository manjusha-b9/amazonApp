import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Productservice } from '../../../services/productservice';
import { productmodule } from '../../../modules/productmodule';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-editproduct',
  imports: [FormsModule,CommonModule],
  templateUrl: './editproduct.html',
  styleUrl: './editproduct.css',
})
export class Editproduct implements OnInit {
private route=inject(ActivatedRoute);
private router=inject(Router);
private service=inject(Productservice);
product : productmodule={
      productId: 0,
    name: '',
    category: '',
    description: '',
    price: 0,
    stock: 0,
    image: ""
}
ngOnInit(): void {
        const id = Number(this.route.snapshot.paramMap.get('id'));

    this.service.getProductById(id).subscribe({
      next: (data) => this.product= data
    });

}
updateProduct() {

    this.service.updateProduct(this.product.productId, this.product)
      .subscribe(() => {

        alert("Updated Successfully");

        this.router.navigate(['/listproducts']);

      });

  }

}
