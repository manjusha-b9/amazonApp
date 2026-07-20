import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Product } from './components/product/product';
import { Editproduct } from './components/admin/editproduct/editproduct';
import { Addproduct } from './components/admin/addproduct/addproduct';
import { Productlist } from './components/admin/productlist/productlist';
import { Productdetails } from './components/productdetails/productdetails';
import { Registor } from './components/registor/registor';
import { Login } from './components/login/login';
import { authGuard } from './guards/auth-guard';
import { Cart } from './components/cart/cart';
import { Order } from './components/order/order';
import { Orderstatus } from './components/orderstatus/orderstatus';
import { Orderupdate } from './components/orderupdate/orderupdate';
import { Profile } from './components/profile/profile';

export const routes: Routes = [
    {path:'',redirectTo:'home', pathMatch:'full'},
    {path:'home',component:Home},
    {path:'product',component:Product,canActivate:[authGuard]},
    {path:'editproduct/:id',component:Editproduct,canActivate:[authGuard]},
    {path:'addproduct',component:Addproduct,canActivate:[authGuard]},
    {path:'listproducts',component:Productlist,canActivate:[authGuard]},
    {path:'productdetails/:id',component:Productdetails,canActivate:[authGuard]},
    {path:'register',component:Registor},
    {path:'login',component:Login},
    {path:'cart',component:Cart,canActivate:[authGuard]},
    {path:'order',component:Order,canActivate:[authGuard]},
     { path: 'orderstatus/:orderId', component: Orderstatus,canActivate:[authGuard] },
  { path: 'orderupdate/:orderId', component: Orderupdate,canActivate:[authGuard] },
  {path:'profile',component:Profile}

];
