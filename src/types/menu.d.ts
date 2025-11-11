//주문 관련
interface side{name: string; num: number}
//interface side{n: number; name: string; num: number}
interface Menu{n: number; dinner: string; style: string, detail: side[]; num: number}
interface OrderBlock{id: number; neworder: Menu[], day: Date, done: boolean}

//메뉴 기본 관련
interface item{name: string, quantity: number}
interface DinnerDetail{name: string, items: item[]}


//재고 관련
interface SideTotals{[sideName: string]: number};//그냥 item 사용해도 되지 않을까?
interface InventoryItem{name: string; num: number};//숫자 하나 더 추가(이름, 현재, 예정)

interface StockItem{name: string, current: number, reservation: number};