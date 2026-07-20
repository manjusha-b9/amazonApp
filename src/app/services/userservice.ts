import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { usermodule } from '../modules/usermodule';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Userservice {
  private api='http://localhost:3000';
  private http=inject(HttpClient);

  register(user:usermodule):Observable<usermodule>{
    return this.http.post<usermodule>(`${this.api}/register`,user);

  }
  login(email:string,password:string):Observable<usermodule>{
    return this.http.post<usermodule>(`${this.api}/login`,{email,password});
  }
  getUser(userId:number){
  return this.http.get<usermodule>(
    `${this.api}/users/${userId}`
  );
}

updateUser(userId:number,user:usermodule){
  return this.http.put(
    `${this.api}/users/${userId}`,
    user
  );
}
}
