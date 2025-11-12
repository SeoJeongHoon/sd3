//import {useState, useEffect} from 'react';
import {useState} from 'react';
import {useOrderStore} from '../store/orderStore';
interface choicetype{n: number; dinner: string; style: string; detail: side[]; num: number};
export default function Order(){

    const dinners=useOrderStore((state)=>state.dinners);
    //const dinners=useOrderStore((state)=>state.dinnermenu.map(dinner => dinner.name));
    const styles=useOrderStore((state)=>state.styles);
    //const detail=useOrderStore((state)=>state.detail);
    const addOrderlist=useOrderStore((state)=>state.addOrderlist);
    const dinnermenu=useOrderStore((state)=>state.dinnermenu);
    //const stock=useOrderStore((state)=>state.stock);
    const checkStock=useOrderStore((state)=>state.checkStock);

    const [choice, setChoice]=useState<choicetype>({n: 0, dinner: '', style: '', detail: [], num: 0});
    const [no, setNo]=useState(1);
    
    const dinnerChange=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
        setChoice((choice)=>({...choice, detail: []}));
        setChoice((choice)=>({...choice, dinner: (e.target.name)}));//디너 이름 확정
        const items=dinnermenu.find((menu)=>menu.name===e.target.name); //확정된 디너를 가지고 바꾸도록 변경
        items.items.map((item)=>(setChoice((choice)=>({...choice, detail: [...choice.detail, {name: item.name, num: item.quantity}]}))));
        };
    
        const styleChange=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
        setChoice((choice)=>({...choice, style: (e.target.name)}))};

        //const [baseItemNames, setBaseItemNames]=useState<string[]>([]);

//     useEffect(() => {
//     if (!choice.dinner) {
//         setChoice((prevChoice) => ({ ...prevChoice, detail: [] }));
//         return;
//     }

//     const menuDetail = dinnermenu.find(menu => menu.name === choice.dinner);

//     if (!menuDetail) {
//         setChoice((prevChoice) => ({ ...prevChoice, detail: [] }));
//         setBaseItemNames([]);
//         return;
//     }
//     const baseNames = menuDetail.items.map(item => item.name);
//     setBaseItemNames(baseNames);

//     const newDetail = menuDetail.items.map((item, index) => ({
//         n: index + 1, 
//         name: item.name, 
//         num: item.quantity
//     }));

//     setChoice((prevChoice) => ({
//         ...prevChoice,
//         detail: newDetail
//     }));   
// }, [choice.dinner]);
   




















    // const detailChange=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
    //     if (choice.detail.some(d => d.name === e.target.name)) return;
    //     setChoice((choice)=>({...choice, detail: [...choice.detail, {n: choice.detail.length + 1, name: e.target.name, num: 1}]}))};

    const numChange=(e: React.ChangeEvent<HTMLInputElement>)=>{
        setChoice((choice)=>({...choice, num: Number(e.target.value)}))
    }
    const dnumChange=(e: React.ChangeEvent<HTMLInputElement>)=>{
        setChoice((prevChoice) => ({
        ...prevChoice,
        detail: prevChoice.detail.map((item) =>
            item.name === e.target.name ? { ...item, num: Number(e.target.value) } : item
        ),
    }));
    }

    const handleSubmit=(e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        if(choice.dinner==='샴페인 축제' && choice.style==='심플'){
            alert('샴페인 축제 디너는 그랜드 또는 디럭스 스타일로만 주문 가능합니다.');
            return;
        }
        if((choice.dinner)&&(choice.style)&&(choice.num>0)){
        addChoose({ ...choice, n: no });
        setChoice({n: 0, dinner: '', style:  '', detail: [], num: 0});
        setNo((no)=>no+1);};
    };
    const [choose, setChoose]=useState<Menu[]>([]);
    const [day, setDay]=useState(new Date);
    const addChoose=(newmenu: Menu)=>{setChoose((choose)=>[...choose, newmenu])};

    const finalSubmit=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
        if(choose.length<=0) return;
        checkStock(choose.flatMap((menu)=>(menu.detail)));//여러 메뉴에서 중복되는 세부메뉴 중복으로 계산 안 됨. 개수 설정하면 곱해야
        addOrderlist(choose, new Date(day)); setChoose([])};    

    const removemenu=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
        setChoose((choose)=>choose.filter((choose)=>choose.n !== Number(e.target.value)));
    };
    // const removedetail=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
    //     if(baseItemNames.includes(e.target.name)) alert("기본아이템입니다. 주의하세요");
    //     setChoice((choice)=>({...choice, detail: choice.detail.filter((detail)=>detail.n !== Number(e.target.value))}))
    // };

    return(
        <>
            <h1>주문<button onClick={finalSubmit}>주문</button></h1>
            <input type='date' placeholder='배달일' name='day' value={day} onChange={(e)=>setDay(e.target.value)}/> 
            <ul>
                {choose.length=== 0 &&
                    <li className='item'><p>There are no registered tasks</p></li>
                }
                {choose.length > 0 && 
                choose.map((chooseitem, index)=>(
                    <li key={index} className='item'>{chooseitem.n}. {chooseitem.dinner}/{chooseitem.style}/<ul className='h'>{chooseitem.detail.map((detailitem, index2)=>(
                        <li key={index2} className='item'>{detailitem.name}{detailitem.num}</li>
                    ))}</ul>/{chooseitem.num} 
                    <button value={chooseitem.n} onClick={removemenu}>삭제 </button>
                </li>))
                }
            </ul>
                
            <form onSubmit={handleSubmit}>
                <label>디너: {choice.dinner} / 스타일: {choice.style} / 
                    {(choice.dinner)&&(choice.style)&&(
                    <>
                    상세: {choice.detail.map((choiceitem, index)=>(
                    <li key={index} className='item'>{choiceitem.name}/{choiceitem.num} <input type='number' min='0' name={choiceitem.name} value={choiceitem.num} onChange={dnumChange}/>
                    {/* <button name={choiceitem.name} value={choiceitem.num} onClick={removedetail}>삭제</button> */}
                    </li>
                    
                ))}</>)}
                </label>
                
                <label>위 구성으로<input type='number' min='0' value={choice.num} onChange={numChange}/>개 </label>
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
                
                {/* {(choice.dinner)&&(choice.style)&&(
                <>
                <h3>상세 메뉴</h3>
                <ul  className='h'>
                    {detail.map((detail, index)=>(<li key={index} className='item'><button name={detail} onClick={detailChange}>{detail}+</button></li>))}
                </ul>
                
                </>)} */}
                
                </form>
                
            </>
        )

}