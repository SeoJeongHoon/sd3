import {useState} from 'react';
import {useOrderStore} from '../store/orderStore';
export default function Stock(){
    const stock=useOrderStore((state)=>state.stock);
    const updateStock=useOrderStore((state)=>state.updateStock);
    const [input, setInput]=useState(stock.map((stock)=>({name: stock.name, quantity: 0})));

    const handleInputChange=(e: React.ChangeEvent<HTMLInputElement>)=>{
        setInput((input)=>(input.map((item)=>item.name===e.target.name ? {...item, quantity: Number(e.target.value)}: item)));
    };
    const handleSubmit=(e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        updateStock(input);
        setInput((input)=>input.map((item)=>({...item, quantity: 0})));
        };
    return(
        <>
            <h1>재고</h1>
            <form onSubmit={handleSubmit}>
            <ul className='stockgrid'>
                {stock.map((item)=>(<li key={item.name} className='item'>
                    <label className='item s'>{item.name}</label> 
                    <label className='item s'>현재: {item.current}</label> 
                    <label className='item s'>예정: {item.reservation}</label> 
                    <label className='item'><input type='number' name={item.name} value={input.find((item2)=>item2.name===item.name)?.quantity} onChange={handleInputChange}/></label> 
                    <label className='item s'>가용: {item.current-item.reservation}</label></li>))}
            </ul>
            <button type='submit'>summit</button></form>
        </>
    );
}