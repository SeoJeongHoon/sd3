import {useState} from 'react';
import {useOrderStore} from '../store/orderStore';
export default function Stock(){
    const detail=useOrderStore((state)=>state.detail);
    const [stock, setStock]=useState([10, 10, 10, 10, 10, 10, 10, 10, 10]);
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