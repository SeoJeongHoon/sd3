import {useState} from 'react';
import {useOrderStore} from '../store/orderStore';
interface choicetype{n: number; dinner: string; style: string; detail: side[]; num: number};
export default function Order(){

    const dinners=useOrderStore((state)=>state.dinners);
    const styles=useOrderStore((state)=>state.styles);
    const detail=useOrderStore((state)=>state.detail);
    const addOrderlist=useOrderStore((state)=>state.addOrderlist);
    
    const [choice, setChoice]=useState<choicetype>({n: 0, dinner: '', style: '', detail: [], num: 0});
    const [no, setNo]=useState(1);
    const [dno, setDNo]=useState(1);
    const [isModify, setIsModify]=useState(false);
    const [modifynum, setModifynum]=useState(0);
    const dinnerChange=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
        setChoice((choice)=>({...choice, dinner: (e.target.name)}))};
    const styleChange=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
        setChoice((choice)=>({...choice, style: (e.target.name)}))};
    const detailChange=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
        if(e.target.name === 'clear detail'){
            setChoice((choice)=>({...choice, detail: []})); return
        }
        setChoice((choice)=>({...choice, detail: [...choice.detail, {n: dno, name: e.target.name, num: 1}]}))
    setDNo((dno)=>dno+1)};

    const minusChange=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); if(choice.num >0) setChoice((choice)=>({...choice, num:  choice.num-1}))};
    const addChange=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); setChoice((choice)=>({...choice, num: choice.num+1}))};

    const minusDetail=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); if(choice.num >0) setChoice((choice)=>({...choice, num:  choice.num-1}))};
    const addDetail=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); setChoice((choice)=>({...choice, num: choice.num+1}))};

    const handleSubmit=(e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        if((choice.dinner)&&(choice.style)&&(choice.num>0)){
        addChoose({ ...choice, n: no });
        setChoice({n: 0, dinner: '', style:  '', detail: [], num: 0});
        setNo((no)=>no+1);
        setDNo(1)};
    };
    const [choose, setChoose]=useState<Menu[]>([]);
    const addChoose=(newmenu: Menu)=>{setChoose((choose)=>[...choose, newmenu])};

    const finalSubmit=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
        if(choose.length<=0) return;
        addOrderlist(choose); setChoose([])};    

    const removemenu=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
        setChoose((choose)=>choose.filter((choose)=>choose.n !== Number(e.target.value)));
    };
    const removedetail=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
        setChoice((choice)=>({...choice, detail: choice.detail.filter((detail)=>detail.n !== Number(e.target.value))}))
    };
    // 🌟 changenumdetail 함수 수정
    const changenumdetail = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        const itemN = Number(e.currentTarget.value); // 클릭된 detail 항목의 n 값 (고유 ID)

        // isModify 상태 토글
        setIsModify((modify) => !modify); 

        // modifynum을 클릭된 항목의 현재 수량으로 설정
        const clickedDetailItem = choice.detail.find(item => item.n === itemN);
        
        // isModify가 켜지거나, 클릭된 항목을 찾았을 때만 modifynum을 설정
        if (!isModify && clickedDetailItem) {
             setModifynum(clickedDetailItem.num); 
        } else {
             setModifynum(0); // 닫을 때는 0으로 초기화
        }
        
        // 향후 수정 시 어떤 항목을 수정할지 저장하는 상태가 필요할 수 있습니다.
        // setModifyingDetailN(itemN); // 예시: 수정 중인 항목의 n을 저장할 새 상태가 필요함
    };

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
                choose.map((chooseitem, index)=>(
                    <li key={index} className='item'>{chooseitem.n}. {chooseitem.dinner}/{chooseitem.style}/<ul className='h'>{chooseitem.detail.map((detailitem, index2)=>(
                        <li key={index2} className='item'>{detailitem.name}{detailitem.num}</li>
                    ))}</ul>/{chooseitem.num} <button value={chooseitem.n} onClick={removemenu}>삭제</button>
                </li>))
                }
                </ul>
                <label>디너: {choice.dinner} / 스타일: {choice.style} / 상세: {choice.detail.map((choiceitem, index)=>(
                    <li key={index} className='item'>{choiceitem.name}/{choiceitem.num}
                    <button value={choiceitem.num} onClick={changenumdetail}>변경</button><button value={choiceitem.n} onClick={removedetail}>삭제</button></li>
                ))}</label>
                <form onSubmit={handleSubmit}>
                
                
                <>
                {isModify && <div><button onClick={minusDetail}>-</button>{modifynum}<button onClick={addDetail}>+</button></div>}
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
                <div><button onClick={minusChange}>-</button>{choice.num}<button onClick={addChange}>+</button></div>
                </form>
                
            </>
        )

}