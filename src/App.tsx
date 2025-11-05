import {useState} from 'react';
import {Route, Routes} from 'react-router';
import Home from './pages/Home';
import RootLayout from './layouts/RootLayout';
export default function App(){
  const [isAdmin, setIsAdmin]=useState(true);//기본값 false
  const [isLogin, setIsLogin]=useState(true);//기본값 false
  const [name, setName]=useState('임시이름');
  return(
    <Routes>
      <Route element={<RootLayout isLogin={isLogin} name={name}/>}>
        <Route path='/' element={<Home isAdmin={isAdmin} isLogin={isLogin}/>}/>
      </Route>
    </Routes>
  );
}