import {useState} from 'react';
export default function Signup(){
    const [username, setUsername]=useState('');
    const [email, setEmail]=useState('');
    const [password, setPassword]=useState('');
    const [passwordConfirm, setPasswordConfirm]=useState('');
    const [number, setNumber]=useState('');
    const [address, setAddress]=useState('');
    const [post, setPost]=useState('');
    const [card, setCard]=useState('');
    const [account, setAccount]=useState('');

    return(
        <h1>회원가입</h1>
    )
}