import {create} from 'zustand';
interface MainStoreState{
    name: string,
    isLogin: boolean;
    isAdmin: boolean;
    setLogin: ()=>void;
    setAdmin: ()=>void,
}
export const useMainStore=create<MainStoreState>((set)=>({
    name: '임시 이름',
    isLogin: true, 
    isAdmin: true,
    setLogin: ()=> set({isLogin: true}),
    setAdmin: ()=> set({isAdmin: true})
}))