interface side{n: number; name: string; num: number}
interface Menu{n: number; dinner: string; style: string, detail: side[]; num: number}
interface OrderBlock{id: number; neworder: Menu[], done: boolean}

interface item{name: string, quantity: number}
interface DinnerDetail{name: string, items: item[]}

interface SideTotals{[sideName: string]: number};
interface InventoryItem{name: string; num: number};