export default function Menu({dinners, styles, detail}: {dinners: string[], styles: string[], detail: string[]}){
    return(
        <>
            <h1>디너</h1> 
                <ul>
                    {dinners.map((dinners, index)=>(<li key={index} className='item'>{dinners}</li>))}
                </ul>
            <h1>스타일</h1>
                <ul>
                    {styles.map((styles, index)=>(<li key={index} className='item'>{styles}</li>))}
                </ul>
            <h1>상세 메뉴</h1>
                <ul>
                    {detail.map((detail, index)=>(<li key={index} className='item'>{detail}</li>))}
                </ul>
        </>
    )
}