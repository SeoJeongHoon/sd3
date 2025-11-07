import {useState} from 'react';
import {useNavigate} from 'react-router';
import {useMainStore} from '../store/mainStore';
//import {axiosInstance} from '../api/axiosInstance';
//import axios from 'axios';
export default function Signin(){
    const isLogin=useMainStore((state)=>state.isLogin);
    const setLogin=useMainStore((state)=>state.setLogin);
    const navigate=useNavigate();
    const [email, setEmail]=useState('');
    const [password, setPassword]=useState('');
    const handleLogin=(e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        /*
        try{  
            const{data}=await axiosInstance.post('/login', {email, password});
            console.log(data);
            */
            setLogin();
            console.log('signin');
            navigate('/');
            /*
        } 
        catch(error){
            if(axios.isAxiosError(error)){const msg=error.response?.data?.message ?? error.message; alert(msg);}
            else if(error instanceof Error){alert(error.message);}
            else{alert("알 수 없는 이유로 실패했습니다.");}
        }
        */
    }
    if(!isLogin){
       return(
            <>
                <h1>로그인</h1>
                <form onSubmit={handleLogin}>
                    <h1>이메일<input type='text' name='email' value={email} onChange={(e)=>setEmail(e.target.value)}/></h1>
                    <h1>패스워드<input type='password' name='password' value={password} onChange={(e)=>setPassword(e.target.value)}/></h1>
                    <button>submit</button>
                </form>
            </>
        );
    }
    else{
        return(
            navigate('/')
        );
    }
}