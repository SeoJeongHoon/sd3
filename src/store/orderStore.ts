import {create} from 'zustand';
interface OrderStoreState{
    dinners: string[];
    styles: string[];
    detail: string[];
    orderlist: OrderBlock[];
    detaillist: side[];
    addOrderlist: (neworder: Menu[]) =>void;
}
export const useOrderStore=create<OrderStoreState>((set)=>({
    dinners: ['발렌타인', '프렌치', '잉글리시', '샴페인 축제'], 
    styles: ['심플', '그랜드', '디럭스'], 
    detail: ['스테이크', '와인', '커피', '샐러드', '에그 스크램블', '베이컨', '빵', '샴페인', '바게트빵'],
    orderlist: [],
    detaillist: [] as side[],
    addOrderlist: (neworder)=>{set((state)=>({...state, orderlist: [ ...state.orderlist, {id: new Date().getTime(), neworder}]}))}, 
    })
)

