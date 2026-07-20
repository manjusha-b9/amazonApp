import { Component, inject, OnInit } from '@angular/core';
import { Orderservice } from '../../services/orderservice';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-orderupdate',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './orderupdate.html',
  styleUrl: './orderupdate.css',
})
export class Orderupdate implements OnInit {

  private orderService = inject(Orderservice);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  orderId!: number;
  status = '';

  ngOnInit(): void {

    this.orderId = Number(this.route.snapshot.paramMap.get('orderId'));

    // Load current order status
    this.orderService.getOrderStatus(this.orderId).subscribe({
      next: (order) => {
        this.status = order.status ?? 'Pending';
      },
      error: () => {
        alert('Order Not Found');
        this.router.navigate(['/order']);
      }
    });

  }

  updateStatus() {

    this.orderService.updateOrderStatus(this.orderId, this.status)
      .subscribe({
        next: () => {
          alert('Status Updated Successfully');
          this.router.navigate(['/order']);
        },
        error: () => {
          alert('Update Failed');
        }
      });

  }

  cancelOrder() {

    this.orderService.cancelOrder(this.orderId)
      .subscribe({
        next: () => {
          alert('Order Cancelled Successfully');
          this.router.navigate(['/order']);
        },
        error: () => {
          alert('Only Pending Orders Can Be Cancelled');
        }
      });

  }

}