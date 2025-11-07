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
export default function App(){
  return(
    <Routes>
      <Route element={<RootLayout />}>
        <Route path='/' element={<Home />}/>
        <Route path='/Coupon' element={<Coupon/>}/>
        <Route path='/Info' element={<Info/>}/>
        <Route path='/Menu' element={<Menu/>}/>
        <Route path='/Myorder' element={<Myorder/>}/>
        <Route path='/Order' element={<Order/>}/>
        <Route path='/Signin' element={<Signin/>}/>
        <Route path='/Signup' element={<Signup/>}/>
        <Route path='/Stock' element={<Stock/>}/>
      </Route>
    </Routes>
  );
}