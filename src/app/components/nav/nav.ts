import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';



@Component({
  selector: 'app-nav',
  imports: [RouterLink],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
private ROUTER=inject(Router);


get isLoggedIn():boolean{
  return localStorage.getItem('user') !== null;

}
LogOut(){
  localStorage.removeItem('user');
  this.ROUTER.navigate(['/login']);
}
}
