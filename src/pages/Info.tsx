import {useMainStore} from '../store/mainStore';
import {useNavigate} from 'react-router';
export default function Info(){
    const isLogin=useMainStore((state)=>state.isLogin);
    const navigate=useNavigate();
    if(isLogin){
        return(
            <h1>정보</h1>
        )
    }
    else{
        return(
            navigate('/')
        );
    }
}