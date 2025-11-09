import { Outlet, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import {useMainStore} from '../store/mainStore';
export default function AdminLayout(){
    const navigate=useNavigate();
    const [show, setShow]=useState(false);
    const isAdmin=useMainStore((state)=>state.isAdmin);
    useEffect(()=>{
        if(!isAdmin){
            navigate('/');
        }
        else{
            setShow(true);
        }
    }, [navigate, isAdmin]);
    return<>{show && <Outlet/>}</>
}