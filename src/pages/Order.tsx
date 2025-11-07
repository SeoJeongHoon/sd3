import {useState} from 'react';
import {useOrderStore} from '../store/orderStore';
export default function Coupon(){
    const dinners=useOrderStore((state)=>state.dinners);
    const styles=useOrderStore((state)=>state.styles);
    const detail=useOrderStore((state)=>state.detail);
    const [choice, setChoice]=useState({dinner: '', style: '', detail: '', number: 0});
    const dinnerChange=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
        setChoice((choice)=>({...choice, dinner: (e.target.name)}))};
    const styleChange=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
        setChoice((choice)=>({...choice, style: (e.target.name)}))};
    const detailChange=(e: React.MouseEvent<HTMLButtonElement>)=>{e.preventDefault(); 
        if(e.target.name === 'clear detail'){
            setChoice((choice)=>({...choice, detail: ''})); return
        }
        setChoice((choice)=>({...choice, detail: (e.target.name)}))};

    return(
        <>
            <h1>주문</h1>
            <label>디너: {choice.dinner} / 스타일: {choice.style} / 상세: {choice.detail}</label>
            <h1>디너</h1> 
            <ul>
                {dinners.map((dinners, index)=>(<li key={index} className='item'><button name={dinners} onClick={dinnerChange}>{dinners}</button></li>))}
            </ul>
            <h1>스타일</h1>
            <ul>
                {styles.map((styles, index)=>(<li key={index} className='item'><button name={styles} onClick={styleChange}>{styles}</button></li>))}
            </ul>
            <h1>상세 메뉴</h1>
            <ul>
                {detail.map((detail, index)=>(<li key={index} className='item'><button name={detail} onClick={detailChange}>{detail}</button></li>))}<button onClick={detailChange}>clear detail</button>
            </ul>
        </>
        //item 가로정렬, 위에 메뉴와 스타일 뜨도록. 상세메뉴는 아래에서 추가, 담기와 주문 버튼 별도. 특정 조건시 담기와 주문 비활성화, 상세메뉴 개수 선택도 상세메뉴 미선택시 아예 출력 안 함.
    )
}