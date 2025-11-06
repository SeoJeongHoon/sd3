import {useState} from 'react';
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
  const [isAdmin, setIsAdmin]=useState(true);//기본값 false, 우선 직원 화면부터 개발하므로 일단 true로
  const [isLogin, setIsLogin]=useState(false);//기본값 false, 로그아웃 화면 개발 완료(메뉴보기는 로그인 상태와 공유)로 true로 진행
  const [name, setName]=useState('임시이름');
  const [dinners, setDinners]=useState(['발렌타인', '프렌치', '잉글리시', '샴페인 축제']);
  const [styles, setStyles]=useState(['심플', '그랜드', '디럭스']);
  const [detail, setDetail]=useState(['스테이크', '와인', '커피', '샐러드', '에그 스크램블', '베이컨', '빵', '샴페인', '바게트빵']);
  const setLogin=()=>{setIsLogin(true)};

  return(
    <Routes>
      <Route element={<RootLayout isLogin={isLogin} name={name}/>}>
        <Route path='/' element={<Home isAdmin={isAdmin} isLogin={isLogin}/>}/>
        <Route path='/Coupon' element={<Coupon/>}/>
        <Route path='/Info' element={<Info/>}/>
        <Route path='/Menu' element={<Menu dinners={dinners} styles={styles} detail={detail}/>}/>
        <Route path='/Myorder' element={<Myorder/>}/>
        <Route path='/Order' element={<Order dinners={dinners} styles={styles} detail={detail}/>}/>
        <Route path='/Signin' element={<Signin setLogin={setLogin}/>}/>
        <Route path='/Signup' element={<Signup/>}/>
        <Route path='/Stock' element={<Stock detail={detail}/>}/>
      </Route>
    </Routes>
  );
}