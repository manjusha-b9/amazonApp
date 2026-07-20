import { Component, inject } from '@angular/core';
import { Userservice } from '../../services/userservice';
import { usermodule } from '../../modules/usermodule';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registor',
  imports: [FormsModule],
  templateUrl: './registor.html',
  styleUrl: './registor.css',
})
export class Registor {
  private userservice=inject(Userservice);
  private router= inject(Router);
  user:usermodule={
    name:'',
    email:'',
    password:'',
    phone:'',
    address:''
  };
  register(){
    this.userservice.register(this.user).subscribe({
      next:()=>{
        alert('Registration is successfully please login ....');
        this.router.navigate(['/login']);
      },
      error:()=>{
        alert("please enter valid details")
      }
    })
  }

}
