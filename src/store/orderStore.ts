import {create} from 'zustand';
interface OrderStoreState{
    dinners: string[];
    styles: string[];
    detail: string[];
    orderlist: OrderBlock[];
    detaillist: side[];
    addOrderlist: (neworder: Menu[]) =>void;
    dinnermenu: DinnerDetail[],
    detailcount: side[];
    calculateSideOptionTotals: (orderBlock: OrderBlock) =>void;
    inventory: InventoryItem[];
    updateInventory: (newItems: InventoryItem[])=>void;
    deductInventory: () =>void;
    markOrderAsDone: (orderId: number) => void;
}
export const useOrderStore=create<OrderStoreState>((set)=>({
    dinners: ['발렌타인', '프렌치', '잉글리시', '샴페인 축제'], 
    styles: ['심플', '그랜드', '디럭스'], 
    detail: ['스테이크', '와인', '커피', '샐러드', '에그 스크램블', '베이컨', '빵', '샴페인', '바게트빵'],
    orderlist: [],
    detaillist: [] as side[],
    addOrderlist: (neworder)=>{set((state)=>({...state, orderlist: [ ...state.orderlist, {id: new Date().getTime(), neworder, done: false}]}))}, 
    
    dinnermenu: [
    {
        name: "발렌타인",
        items: [
            { name: "와인", quantity: 1 },
            { name: "스테이크", quantity: 1 }
        ]
    },
    {
        name: "프렌치",
        items: [
            { name: "커피", quantity: 1 },
            { name: "와인", quantity: 1 },
            { name: "샐러드", quantity: 1 },
            { name: "스테이크", quantity: 1 }
        ]
    },
    {
        name: "잉글리시",
        items: [
            { name: "에그", quantity: 1 },
            { name: "베이컨", quantity: 1 },
            { name: "빵", quantity: 1 },
            { name: "스테이크", quantity: 1 }
        ]
    },
    {
        name: "샴페인 축제",
        items: [
            { name: "샴페인", quantity: 1 },
            { name: "바게트", quantity: 4 }, 
            { name: "커피", quantity: 1 },
            { name: "와인", quantity: 1 },
            { name: "스테이크", quantity: 1 }
        ]
    }
    ],
    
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

