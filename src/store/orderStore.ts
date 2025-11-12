import {create} from 'zustand';
interface OrderStoreState{
    dinners: string[];//디너 목록. 장기적으로는 dinnermenu에 흡수
    styles: string[];//스타일 목록
    dinnermenu: DinnerDetail[],//디너 구성

    orderlist: OrderBlock[];//주문목록들
    addOrderlist: (neworder: Menu[], day: Date) =>void;//주문 구성하기. 주문목록에 추가
    stock: StockItem[];//진짜 재고. 이름, 현재 재고, 예약 재고
    updateStock: (newStock: item[])=>void;//재고 업데이트
    checkStock: (newStock: side[])=>void;
    changecurres: (newStock: side[])=>void;
    orderlistdone: (id: number)=>void;

    inventory: InventoryItem[];//이게 진짜 재고. item으로 바꿀 것. 이거는 9개 다 해놓는다. 숫자 하나 더 추가
    detailcount: side[];//재고에서 예정 물량. 필요없을수도?
    detaillist: side[];//넌 뭐냐

    calculateSideOptionTotals: (orderBlock: OrderBlock) =>void;    
    updateInventory: (newItems: InventoryItem[])=>void;
    deductInventory: () =>void;
    markOrderAsDone: (orderId: number) => void;

    detail: string[];//세부 메뉴 목록. 필요없을지도? inventory에 흡수
}
export const useOrderStore=create<OrderStoreState>((set)=>({
    dinners: ['발렌타인', '프렌치', '잉글리시', '샴페인 축제'], 
    styles: ['심플', '그랜드', '디럭스'], 
    dinnermenu: [
        {name: "발렌타인", items: [{ name: "와인", quantity: 1 }, { name: "스테이크", quantity: 1 }]},
        {name: "프렌치", items: [{ name: "커피", quantity: 1 }, { name: "와인", quantity: 1 }, { name: "샐러드", quantity: 1 }, { name: "스테이크", quantity: 1 }]},
        {name: "잉글리시", items: [{ name: "에그 스크램블", quantity: 1 }, { name: "베이컨", quantity: 1 }, { name: "빵", quantity: 1 }, { name: "스테이크", quantity: 1 }]},
        {name: "샴페인 축제", items: [{ name: "샴페인", quantity: 1 }, { name: "바게트", quantity: 4 }, { name: "커피", quantity: 1 }, { name: "와인", quantity: 1 }, { name: "스테이크", quantity: 1 }]}
    ],

    orderlist: [],
    addOrderlist: (neworder, day)=>{set((state)=>({...state, orderlist: [ ...state.orderlist, {id: new Date().getTime(), neworder, day: day, done: false}]}))}, 
    
    stock: [ 
        { name: '스테이크', current: 10 , reservation: 0},
        { name: '와인', current: 10 , reservation: 0},
        { name: '커피', current: 10 , reservation: 0},
        { name: '샐러드', current: 10 , reservation: 0},
        { name: '에그 스크램블', current: 10 , reservation: 0},
        { name: '베이컨', current: 10 , reservation: 0},
        { name: '빵', current: 10 , reservation: 0},
        { name: '샴페인', current: 10 , reservation: 0},
        { name: '바게트빵', current: 10 , reservation: 0},
    ] as StockItem[],

    updateStock: (newStock)=>{
        set(
            (state)=>({...state, stock: state.stock.map((item)=>(
                {...item, current: (newStock.find((item2)=>item2.name===item.name) ? item.current+(newStock.find((item2)=>item2.name===item.name).quantity) : item.current)}))})
        )
    },
    checkStock: (newStock)=>{
        set(
            (state)=>({...state, stock: state.stock.map((item)=>(
                {...item, reservation: (newStock.find((item2)=>item2.name===item.name) ? item.reservation+(newStock.find((item2)=>item2.name===item.name).num) : item.reservation)
                    
                }
            ))})
        )
    },
    changecurres: (newStock)=>{
        set(
            (state)=>({...state, stock: state.stock.map((item)=>(
                {...item, reservation: (newStock.find((item2)=>item2.name===item.name) ? item.reservation-(newStock.find((item2)=>item2.name===item.name).num) : item.reservation), 
                    current: (newStock.find((item2)=>item2.name===item.name) ? item.current-(newStock.find((item2)=>item2.name===item.name).num) : item.current)
                    
                }
            ))})
        )
    },



    orderlistdone: (id)=>{
        set(
            (state)=>({...state, orderlist: state.orderlist.map((block)=>(
                block.id===id? {...block, done: true}: block
            ))})
        )
    },
    updateInventory: (newItems) => {
         set(state => {
             const currentInventoryMap = new Map(state.inventory.map(i => [i.name, i.num]));
            
             // newItems의 수량만큼 현재 재고에 더합니다.
             newItems.forEach(newItem => {
                 const current = currentInventoryMap.get(newItem.name) || 0;
                 currentInventoryMap.set(newItem.name, current + newItem.num);
             });
            
             // Map을 다시 배열로 변환
             const updatedInventory = Array.from(currentInventoryMap, ([name, num]) => ({ name, num }));
            
             return { inventory: updatedInventory };
         });
     },



























    detail: ['스테이크', '와인', '커피', '샐러드', '에그 스크램블', '베이컨', '빵', '샴페인', '바게트빵'],
    detaillist: [] as side[],
    detailcount: [] as side[],
    
    calculateSideOptionTotals: (orderBlock)=>{
        const totals: SideTotals={};
        
        orderBlock.neworder.forEach(menu => {
            menu.detail.forEach(side => {
                // (side.num * menu.num) 계산
                const quantity = side.num * menu.num;
                totals[side.name] = (totals[side.name] || 0) + quantity;
            });
        });
        const newDetaillist: side[] = Object.entries(totals).map(([name, num], index) => ({
            n: index + 1, // 순서 번호는 임의로 index + 1 사용
            name: name,
            num: num,     // 계산된 총 수량
        }));
        set(() => ({
            detailcount: newDetaillist,
        }));
    },
        
    inventory: [ 
        { name: '스테이크', num: 10 },
        { name: '와인', num: 10 },
        { name: '커피', num: 10 },
        { name: '샐러드', num: 10 },
        { name: '에그 스크램블', num: 10 },
        { name: '베이컨', num: 10 },
        { name: '빵', num: 10 },
        { name: '샴페인', num: 10 },
        { name: '바게트빵', num: 10 },
    ] as InventoryItem[],
   
    
     deductInventory: () => {
        set(state => {
            const totalsToDeduct = state.detailcount; // calculateSideOptionTotals로 계산된 총합

            console.log("--- 재고 차감 시도 ---");
        console.log("차감 대상 (계산된 총합):", totalsToDeduct); 
        console.log("현재 재고:", state.inventory);
            const currentInventory = [...state.inventory]; // 재고 배열 복사
            
            const updatedInventory = currentInventory.map(item => {
                // 차감할 항목을 totalsToDeduct에서 찾습니다.
                const deduction = totalsToDeduct.find(deductItem => deductItem.name === item.name);
                
                if (deduction) {
                    // 계산된 수량만큼 현재 재고에서 차감합니다.
                    const newNum = item.num - deduction.num;
                    
                    // 재고는 0 미만이 될 수 없도록 처리 (선택 사항)
                    return { ...item, num: Math.max(0, newNum) };
                }
                // 차감할 항목이 없으면 그대로 유지합니다.
                return item;
            });
            
            return {
                inventory: updatedInventory,
                // 💡 차감 후, detaillist는 비우는 것이 일반적입니다. (선택 사항)
                // detaillist: [] 
            };
        });
    },
    markOrderAsDone: (orderId) => {
        set(state => ({
            orderlist: state.orderlist.map(order => 
                order.id === orderId 
                    ? { ...order, done: true } 
                    : order
            )
        }));
    },

})
)

