import {useMainStore} from '../store/mainStore';
import {useNavigate} from 'react-router';
import {useOrderStore} from '../store/orderStore';
export default function Myorder(){
    const orderlist=useOrderStore((state)=>state.orderlist);
    const isLogin=useMainStore((state)=>state.isLogin);
    const navigate=useNavigate();
    if(isLogin){
        return(
            <>
            <h1>주문내역</h1>
            <ul>
            {orderlist.length=== 0 &&
            <li className='item order__item--empty'>
                <p className='todo__text--empty'>There are no registered tasks</p>
            </li>
            }
            {orderlist.length > 0 &&
            orderlist.map((orderblock)=>(
            <li key={orderblock.id} className='item' >
                <ul className='h'>{
                    orderblock.neworder.map((neworder, index)=>(
                    <li key={index} className='item' >
                        {neworder.n}. {neworder.dinner}/{neworder.style}/{neworder.num}/{neworder.detail}
                    </li>))
                }</ul>
            </li>))
            }
        </ul>
        </>
        );
    }
    else{
        return(
            navigate('/')
        );
    }
}