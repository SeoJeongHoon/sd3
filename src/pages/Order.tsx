export default function Coupon({dinners, styles, detail}: {dinners: string[], styles: string[], detail: string[]}){
    return(
        <>
            <h1>주문</h1>
            <h1>디너</h1> 
            <ul>
                    {dinners.map((dinners, index)=>(<li key={index} className='item'><button name={dinners}>{dinners}</button></li>))}
            </ul>
            <h1>스타일</h1>
            <ul>
                    {styles.map((styles, index)=>(<li key={index} className='item'><button name={styles}>{styles}</button></li>))}
            </ul>
            <h1>상세 메뉴</h1>
            <ul>
                    {detail.map((detail, index)=>(<li key={index} className='item'><button name={detail}>{detail}</button></li>))}
            </ul>
        </>
        
    )
}