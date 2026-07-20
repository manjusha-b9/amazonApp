import { Component, inject } from '@angular/core';
import { Userservice } from '../../services/userservice';
import { Router, RouterLink } from '@angular/router';
import { usermodule } from '../../modules/usermodule';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule,RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
private userservice=inject(Userservice);
private router=inject(Router);

email='';
password='';

login(){
  this.userservice.login(this.email,this.password).subscribe({
    next:(res:usermodule)=>{
      localStorage.setItem('user',JSON.stringify(res));
      alert("login successfully");
      this.router.navigate(["/home"]);
    },
    error:()=>{
      alert("Invalid email  or password");
    }
  })
}

}
