import {useOrderStore} from '../store/orderStore';
export default function Myorder(){
    const orderlist=useOrderStore((state)=>state.orderlist);
    const calculateSideOptionTotals=useOrderStore((state)=>state.calculateSideOptionTotals);
    const deductStock = useOrderStore((state) => state.deductInventory);
    const markOrderAsDone = useOrderStore((state) => state.markOrderAsDone);

    const doneHandler=(e: React.MouseEvent<HTMLButtonElement>)=>{    
        const targetOrderBlock = orderlist.find(order => order.id === Number(e.target.value));
        if (targetOrderBlock) {
            calculateSideOptionTotals(targetOrderBlock);
            deductStock();
            markOrderAsDone(Number(e.target.value));
        }
    };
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
                                {neworder.n}. {neworder.dinner}/{neworder.style}/<ul className='h'>{neworder.detail.map((neworderdetail, index2)=>(
                                    <li key={index2} className='item'>{neworderdetail.name}+{neworderdetail.num}</li>
                        ))}</ul>/{neworder.num}
                    </li>))
            }</ul>{orderblock.day.toLocaleDateString('ko-KR')}/{orderblock.done?'완료':<button value={orderblock.id} onClick={doneHandler}>미완료</button>}
        </li>))
        }
        </ul>
        </>
    );
}