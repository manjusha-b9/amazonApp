import { Component, inject, OnInit } from '@angular/core';
import { Userservice } from '../../services/userservice';
import { usermodule } from '../../modules/usermodule';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {

  private userService = inject(Userservice);

  user: usermodule = {
    userId: 0,
    name: '',
    email: '',
    password: '',
    phone: '',
    address: ''
  };

  isEdit = false;

  ngOnInit(): void {

    const loggedUser = JSON.parse(localStorage.getItem('user')!);

    this.userService.getUser(loggedUser.userId).subscribe({
      next: (res) => {
        this.user = res;
      },
      error: () => {
        alert('Unable to load profile');
      }
    });

  }

  editProfile() {
    this.isEdit = true;
  }

  updateProfile() {

    this.userService.updateUser(this.user.userId!, this.user).subscribe({
      next: () => {

        alert('Profile Updated Successfully');

        localStorage.setItem('user', JSON.stringify(this.user));

        this.isEdit = false;

      },
      error: () => {
        alert('Update Failed');
      }
    });

  }

}