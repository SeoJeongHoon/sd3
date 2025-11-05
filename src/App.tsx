import {useState} from 'react';
import {Route, Routes} from 'react-router';
import Home from './pages/Home';
import Coupon from './pages/Coupon';
import Info from './pages/Info';
import Menu from './pages/Menu';
import Myorder from './pages/Myorder';
import Order from './pages/Order';
import Signin from './pages/SignIn';
import Signup from './pages/Signup';
import Stock from './pages/Stock';
import RootLayout from './layouts/RootLayout';
export default function App(){
  const [isAdmin, setIsAdmin]=useState(true);//기본값 false, 우선 직원 화면부터 개발하므로 일단 true로
  const [isLogin, setIsLogin]=useState(true);//기본값 false, 로그아웃 화면 개발 완료(메뉴보기는 로그인 상태와 공유)로 true로 진행
  const [name, setName]=useState('임시이름');
  return(
    <Routes>
      <Route element={<RootLayout isLogin={isLogin} name={name}/>}>
        <Route path='/' element={<Home isAdmin={isAdmin} isLogin={isLogin}/>}/>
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