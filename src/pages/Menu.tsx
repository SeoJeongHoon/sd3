import {useOrderStore} from '../store/orderStore';
export default function Menu(){
    const dinners=useOrderStore((state)=>state.dinners);
    const styles=useOrderStore((state)=>state.styles);
    const detail=useOrderStore((state)=>state.detail);
    return(
        <>
            <h1>디너</h1> 
                <ul className='h'>
                    {dinners.map((dinners, index)=>(<li key={index} className='item'>{dinners}</li>))}
                </ul>
            <h1>스타일</h1>
                <ul className='h'>
                    {styles.map((styles, index)=>(<li key={index} className='item'>{styles}</li>))}
                </ul>
            <h1>상세 메뉴</h1>
                <ul className='h'>
                    {detail.map((detail, index)=>(<li key={index} className='item'>{detail}</li>))}
                </ul>
        </>
        //클릭시 밑에 메뉴가 뜨도록. item은 가로정렬
    )
}