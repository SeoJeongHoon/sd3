import {useState} from 'react';
import {useNavigate} from 'react-router';
import {useMainStore} from '../store/mainStore';
//import {axiosInstance} from '../api/axiosInstance';
//import axios from 'axios';
export default function Signup(){
    const navigate=useNavigate();
    const isLogin=useMainStore((state)=>state.isLogin);
    const [username, setUsername]=useState('');
    const [email, setEmail]=useState('');
    const [password, setPassword]=useState('');
    const [passwordConfirm, setPasswordConfirm]=useState('');
    const [number, setNumber]=useState('');
    const [address, setAddress]=useState('');
    const [post, setPost]=useState('');
    const [card, setCard]=useState('');
    const [account, setAccount]=useState('');
    const handleSignup=(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        /*
        try{
            //유효성검사
            const{data}=await axiosInstance.post('/register', {username, email, password, number, address, post, card, account});
            if(data){
                alert('회원가입을 완료했습니다. \n로그인 후 이용해 주세요.');
                setPassword('');
                setPasswordConfirm('');
                setUsername('');
                setEmail('');
                setNumber('');
                setAddress('');
                setPost('');
                setCard('');
                setAccount('');
                */
                navigate('/Signin');
                /*
            };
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
                <h1>회원가입</h1>
                    <form onSubmit={handleSignup}> 
                        <h1>이름<input type='text' name='name' value={username} onChange={(e)=>setUsername(e.target.value)}/></h1>
                        <h1>이메일<input type='text' name='email' value={email} onChange={(e)=>setEmail(e.target.value)}/></h1>
                        <h1>패스워드<input type='password' name='password' value={password} onChange={(e)=>setPassword(e.target.value)}/></h1>
                        <h1>패스워드확인<input type='password' value={passwordConfirm} onChange={(e)=>setPasswordConfirm(e.target.value)}/></h1>
                        <h1>번호<input type='text' name='number' value={number} onChange={(e)=>setNumber(e.target.value)}/></h1>
                        <h1>주소<input type='text' name='address' value={address} onChange={(e)=>setAddress(e.target.value)}/></h1>
                        <h1>우편번호<input type='text' name='post' value={post} onChange={(e)=>setPost(e.target.value)}/></h1>
                        <h1>결제수단<input type='text' name='card' value={card} onChange={(e)=>setCard(e.target.value)}/></h1>
                        <h1>계좌<input type='text' name='account' value={account} onChange={(e)=>setAccount(e.target.value)}/></h1>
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