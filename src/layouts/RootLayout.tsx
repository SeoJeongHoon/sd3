import {Outlet} from 'react-router';
export default function RootLayout({isLogin, name}: {isLogin: boolean, name: string}){
    if(isLogin){
        return(
            <>
                <header>{name}님 환영합니다. <label>정보</label> <label>로그아웃</label></header>
                <Outlet />
                <footer><label>Home</label></footer>
            </>
        );
    }
    return(
        <>
            <header><label>회원가입</label> <label>로그인</label></header>
            <Outlet />
            <footer>Home</footer>
        </>
    );
}