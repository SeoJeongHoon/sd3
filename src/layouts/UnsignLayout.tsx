import { Outlet, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import {useMainStore} from '../store/mainStore';
export default function UnsignLayout(){
    const navigate=useNavigate();
    const [show, setShow]=useState(false);
    const isLogin=useMainStore((state)=>state.isLogin);
    //const user=useMainStore((state)=>state.user);
    useEffect(()=>{
        if(isLogin){
            navigate('/');
        }
        else{
            setShow(true);
        }
    }, [navigate, isLogin]);
    return<>{show && <Outlet/>}</>
}