import {useState} from 'react';
import {useNavigate} from 'react-router';
import {useMainStore} from '../store/mainStore';
import {useOrderStore} from '../store/orderStore';
export default function Coupon(){
    const isLogin=useMainStore((state)=>state.isLogin);
    const isAdmin=useMainStore((state)=>state.isAdmin);
    const navigate=useNavigate();
    
    const dinners=useOrderStore((state)=>state.dinners);
    const styles=useOrderStore((state)=>state.styles);
    const detail=useOrderStore((state)=>state.detail);
    const addOrderlist=useOrderStore((state)=>state.addOrderlist);
    
    const [choice, setChoice]=useState({n: 0, dinner: '', style: '', detail: '', num: 0});
    const [no, setNo]=useState(1);
    const dinnerChange=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
        setChoice((choice)=>({...choice, dinner: (e.target.name)}))};
    const styleChange=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
        setChoice((choice)=>({...choice, style: (e.target.name)}))};
    const detailChange=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
        if(e.target.name === 'clear detail'){
            setChoice((choice)=>({...choice, detail: ''})); return
        }
        setChoice((choice)=>({...choice, detail: (e.target.name)}))};

    const minusChange=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); if(choice.num >0) setChoice((choice)=>({...choice, num:  choice.num-1}))};
    const addChange=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); setChoice((choice)=>({...choice, num: choice.num+1}))};
    const resetChange=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); setChoice((choice)=>({...choice, num:  0}))};

    const handleSubmit=(e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        if((choice.dinner)&&(choice.style)&&(choice.num>0)){
        addChoose({ ...choice, n: no });
        setChoice({n: 0, dinner: '', style:  '', detail: '', num: 0});
        setNo((no)=>no+1);};
    };
    const [choose, setChoose]=useState<Menu[]>([]);
    const addChoose=(newmenu: Menu)=>{setChoose((choose)=>[...choose, newmenu])};

    const finalSubmit=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
        if(choose.length<=0) return;
        addOrderlist(choose); setChoose([])};    

    const remove=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
        setChoose((choose)=>choose.filter((choose)=>choose.n !== Number(e.target.value)));
    };

    if(isLogin && !isAdmin){
        return(
            <>
                <h1>주문
                <button onClick={finalSubmit}>주문</button></h1>
                <ul>
                {choose.length=== 0 &&
                <li className='item'>
                    <p>There are no registered tasks</p>
                </li>
                }
                {choose.length > 0 && 
                choose.map((choose, index)=>(
                    <li key={index} className='item'>{choose.n}. {choose.dinner}/{choose.style}/{choose.detail}/{choose.num} <button value={choose.n} onClick={remove}>삭제</button>
                </li>))
                }
                </ul> 
                <label>디너: {choice.dinner} / 스타일: {choice.style} / 상세: {choice.detail}</label>
                <form onSubmit={handleSubmit}>
                
                
                <>
                <button>담기</button>

                <h3>디너</h3> 
                <ul  className='h'>
                    {dinners.map((dinners, index)=>(<li key={index} className='item'><button name={dinners} onClick={dinnerChange}>{dinners}</button></li>))}
                </ul>
                <h3>스타일</h3>
                <ul  className='h'>
                    {styles.map((styles, index)=>(<li key={index} className='item'><button name={styles} onClick={styleChange}>{styles}</button></li>))}
                </ul>
                </>
                {(choice.dinner)&&(choice.style)&&(
                <>
                <h3>상세 메뉴</h3>
                <ul  className='h'>
                    {detail.map((detail, index)=>(<li key={index} className='item'><button name={detail} onClick={detailChange}>{detail}</button></li>))}
                    <button onClick={detailChange}>clear detail</button>
                </ul>
                
                </>)}
                <div><button onClick={minusChange}>-</button>{choice.num}<button onClick={addChange}>+</button><button name='0' onClick={resetChange}>삭제</button></div>
                </form>
                
            </>
        )
    }
    else{
        return(
            navigate('/')
        );
    }
}