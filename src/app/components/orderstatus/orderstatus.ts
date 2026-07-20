import { Component, inject, OnInit } from '@angular/core';
import { Orderservice } from '../../services/orderservice';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ordermodule } from '../../modules/ordermodule';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-orderstatus',
  imports: [FormsModule,CommonModule],
  templateUrl: './orderstatus.html',
  styleUrl: './orderstatus.css',
})
export class Orderstatus implements OnInit{

  private orderService = inject(Orderservice);
  private route = inject(ActivatedRoute);

  orderId!: number;
order?: ordermodule;
ngOnInit(): void {
   this.orderId = Number(this.route.snapshot.paramMap.get('orderId'));
    this.searchOrder();
 
}
  searchOrder() {

    this.orderService.getOrderStatus(this.orderId).subscribe({
      next: (res) => {
        this.order = res;
      },
      error: () => {
        alert('Order Not Found');
      }
    });

  }
}
