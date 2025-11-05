export default function Stock({detail}: {detail: string[]}){
    return(
        <>
            <h1>재고</h1>
            <ul>
                {detail.map((detail, index)=>(<li key={index} className='item'>{detail} 현재 예정 <input type='text' name={detail}/> 총</li>))}
            </ul>
        </>
        
    )
}