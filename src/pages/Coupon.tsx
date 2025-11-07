import {useMainStore} from '../store/mainStore';
import {useNavigate} from 'react-router';
export default function Coupon(){
    const isLogin=useMainStore((state)=>state.isLogin);
    const isAdmin=useMainStore((state)=>state.isAdmin);
    const navigate=useNavigate();
    if(isLogin && isAdmin){
        return(
            <h1>쿠폰</h1>
        );
    }
    else{
        return(
            navigate('/')
        );
    }
}