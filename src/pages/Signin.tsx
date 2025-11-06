import {useState} from 'react';
import {useNavigate} from 'react-router';
export default function Signin({setLogin}: {setLogin: ()=>void}){
    const navigate=useNavigate();
    const [email, setEmail]=useState('');
    const [password, setPassword]=useState('');
    const handleLogin=(e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        console.log(email, password);
        setLogin();
        console.log('signined');
        navigate('/');
    }
    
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