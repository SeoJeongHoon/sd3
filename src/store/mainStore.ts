import {create} from 'zustand';

interface MainStoreState{
    user: User | null;
    accessToken: string | null;
    setLogin: (user: User, accessToken: string)=>void;
    unsetLogin: ()=>void;
    name: string,
    isLogin: boolean;
    isAdmin: boolean;
    setLoginT: ()=>void;
    setAdmin: ()=>void;
    setLogoutT: ()=>void;
    setNotAdmin: ()=>void
}
export const useMainStore=create<MainStoreState>((set)=>({
    user: null, 
    accessToken: null,
    setLogin: (user, accessToken)=>set({user, accessToken}),
    unsetLogin: ()=>set({user: null, accessToken: null}),
    name: '임시 이름',//user에 흡수 예정
    isLogin: true, //user에 흡수 예정
    isAdmin: false,//user에 흡수 예정
    setLoginT: ()=> set({isLogin: true}),//setAuth에 흡수 예정
    setAdmin: ()=> set({isAdmin: true}),//setAuth에 흡수 예정
    setLogoutT: ()=>set({isLogin: false}),//unsetAuth에 흡수 예정
    setNotAdmin: ()=> set({isAdmin: false})//실제로는 필요없음
}))

