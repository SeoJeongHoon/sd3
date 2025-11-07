import {useState} from 'react';
import {useOrderStore} from '../store/orderStore';
export default function Stock(){
    const detail=useOrderStore((state)=>state.detail);
    const [stock, setStock]=useState([0, 0, 0, 0, 0, 0, 0, 0, 0]);
    return(
        <>
            <h1>재고</h1>
            <ul className='stockgrid'>
                {detail.map((detail, index)=>(<li key={index} className='item'>{detail} 현재: {stock[index]} 예정: 0 <input type='text' name={detail}/> 총: {stock[index]}</li>))}
            </ul>
            <button>summit</button>
        </>
        //계산기에서 구조 따오기. 가로 5칸, 현재는 저장, 예정은 주문 목록에서 가져오든 따로 만들든, 총은 즉석 계산(입력값 반영)
    )
}