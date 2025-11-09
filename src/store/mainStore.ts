import {create} from 'zustand';
interface User{email: string; username: string}

interface MainStoreState{
    user: User | null;
    accessToken: string | null;
    setAuth: (user: User, accessToken: string)=>void;
    unsetLogin: ()=>void;
    name: string,
    isLogin: boolean;
    isAdmin: boolean;
    setLogin: ()=>void;
    setAdmin: ()=>void,
}
export const useMainStore=create<MainStoreState>((set)=>({
    user: null, 
    accessToken: null,
    setAuth: (user, accessToken)=>set({user, accessToken}),
    unsetLogin: ()=>set({user: null, accessToken: null}),
    name: '임시 이름',//user에 흡수 예정
    isLogin: true, //user에 흡수 예정
    isAdmin: false,//user에 흡수 예정
    setLogin: ()=> set({isLogin: true}),//setAuth에 흡수 예정
    setAdmin: ()=> set({isAdmin: true})//setAuth에 흡수 예정
}))