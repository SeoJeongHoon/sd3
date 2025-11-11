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
    )
}
/*

발렌타인 디너: Valentine dinner. 작은 하트 모양과 큐피드가 장식된 접시에 냅킨과 함께 와인과 스테이크가 제공 
프렌치 디너: French dinner. 커피 한잔, 와인 한잔, 샐러드, 스테이크 제공 
잉글리시 디너: English dinner. 에그 스크램블, 베이컨, 빵, 스테이크가 제공된다
샴페인 축제 디너: Champagne Feast dinner. 항상 2인 식사이고샴페인 1병, 4개의 바게트빵, 커피 포트, 와인, 스테이크 제공

샴페인 축제 디너는 그랜드 또는 디럭스 스타일로. 
만 주문 가능하다. 
심플스타일플라스틱 접시와 플라스틱 컵종이 냅킨이 플라스틱 쟁반에 제공(simple) : , 
되고와인이 포함되면 잔은 플라스틱 잔 제공 , 
그랜드스타일도자기 접시와 도자기 컵흰색 면 냅킨이 나무 쟁반에 제공되고(grand) : , , 
와인이 포함되면 잔은 플라스틱 잔 제공 
디럭스스타일꽃들이 있는 작은 꽃병도자기 접시와 도자기 컵린넨 냅킨이 (deluxe) : , , 
나무 쟁반에 제공되고와인이 포함되면 잔은 유리 잔 제공 
*/