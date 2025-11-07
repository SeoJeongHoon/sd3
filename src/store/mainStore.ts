import {create} from 'zustand';
interface MainStoreState{
    name: string,
    isLogin: boolean;
    isAdmin: boolean;
    setLogin: ()=>void, 
    setAdmin: ()=>void,
}
export const useMainStore=create<MainStoreState>((set, get)=>({
    name: '임시 이름',
    isLogin: true, 
    isAdmin: false,
    setLogin: ()=> set({isLogin: true}),
    setAdmin: ()=> set({isAdmin: true})
}))