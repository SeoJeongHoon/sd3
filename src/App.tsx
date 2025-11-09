import {Route, Routes} from 'react-router';
import Home from './pages/Home';
import Coupon from './pages/Coupon';
import Info from './pages/Info';
import Menu from './pages/Menu';
import Myorder from './pages/Myorder';
import Order from './pages/Order';
import Signin from './pages/Signin';
import Signup from './pages/Signup';
import Stock from './pages/Stock';
import RootLayout from './layouts/RootLayout';
import AdminLayout from './layouts/AdminLayout';
import UserLayout from './layouts/UserLayout';
import UnsignLayout from './layouts/UnsignLayout';
import SignLayout from './layouts/SignLayout';

export default function App(){
  
  return(
    <Routes>
      <Route element={<RootLayout />}>
        <Route path='/' element={<Home />}/>
        <Route path='/Menu' element={<Menu/>}/>
        <Route element={<UnsignLayout/>}>
          <Route path='/Signin' element={<Signin/>}/>
          <Route path='/Signup' element={<Signup/>}/>
        </Route>
        <Route element={<SignLayout/>}>
          <Route path='/Myorder' element={<Myorder/>}/>
          <Route path='/Info' element={<Info/>}/>
          <Route element={<UserLayout/>}>
            <Route path='/Order' element={<Order/>}/>
          </Route>
          <Route element={<AdminLayout/>}>
            <Route path='/Coupon' element={<Coupon/>}/>
            <Route path='/Stock' element={<Stock/>}/>
          </Route>
        </Route>    
      </Route>
    </Routes>
  );
}