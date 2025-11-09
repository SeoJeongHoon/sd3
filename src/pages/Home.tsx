import {Link} from "react-router";
import {useMainStore} from '../store/mainStore';
export default function Home(){
    const isLogin=useMainStore((state)=>state.isLogin);
    const isAdmin=useMainStore((state)=>state.isAdmin);
    //const user=useMainStore((state)=>state.user);
    if(isLogin){
        return(
            <>
                <h1>Home</h1>
                <h1>로그인 화면</h1>
                <Link to='/Menu'>메뉴보기</Link>
                {!isAdmin &&(
                    <>
                        <div><Link to='/Order'>주문하기</Link></div>
                        <div><Link to='/Myorder'>주문내역</Link></div>
                    </>
                )}
                {isAdmin &&(
                    <>
                        <div><Link to='/Myorder'>주문 관리</Link></div>
                        <div><Link to='/Stock'>재고 관리</Link></div>
                        <div><Link to='/Coupon'>쿠폰 관리</Link></div>
                    </>
                )}
            </>
        );
    }
    else{
        return(
            <>
                <h1>Home</h1>
                <h1>비로그인 화면</h1>
                <Link to='/Menu'>메뉴보기</Link>
            </>
    );
    }
    
}