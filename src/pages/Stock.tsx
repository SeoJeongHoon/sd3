import {useState} from 'react';
import {useOrderStore} from '../store/orderStore';
import {useMainStore} from '../store/mainStore';
import {useNavigate} from 'react-router';
export default function Stock(){
    const detail=useOrderStore((state)=>state.detail);
    const [stock, setStock]=useState([10, 10, 10, 10, 10, 10, 10, 10, 10]);
    const isLogin=useMainStore((state)=>state.isLogin);
    const isAdmin=useMainStore((state)=>state.isAdmin);
    const navigate=useNavigate();
    if(isLogin && isAdmin){
        return(
            <>
                <h1>재고</h1>
                <ul className='stockgrid'>
                    {detail.map((detail, index)=>(<li key={index} className='item'>
                        <label className='item s'>{detail}</label> <label className='item s'>현재: {stock[index]}</label> <label className='item s'>예정: 0</label> <label className='item s'><input type='text' name={detail}/></label> <label className='item s'>총: {stock[index]}</label></li>))}
                </ul>
                <button>summit</button>
            </>
        )
    }
    else{
        return(
            navigate('/')
        );
    }
}