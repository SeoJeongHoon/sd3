import {Link, Outlet} from 'react-router';
import {useMainStore} from '../store/mainStore';
export default function RootLayout(){
    const name=useMainStore((state)=>state.name);
    const isLogin=useMainStore((state)=>state.isLogin);
    if(isLogin){
        return(
            <>
                <header>{name}님 환영합니다. <Link to='/Info'>정보</Link> <label>로그아웃</label></header>
                <Outlet />
                <footer><Link to='/'>Home</Link></footer>
            </>
        );
    }
    return(
        <>
            <header><Link to='/Signup'>회원가입</Link> <Link to='/Signin'>로그인</Link></header>
            <Outlet />
            <footer><Link to='/'>Home</Link></footer>
        </>
    );
}