export default function Home({isLogin, isAdmin}: {isLogin: boolean, isAdmin: boolean}){
    if(isLogin){
        return(
            <>
                <h1>Home</h1>
                <h1>로그인 화면</h1>
                <label>메뉴보기</label>
                {!isAdmin &&(
                    <>
                        <div>주문하기</div>
                    </>
                )}
                {isAdmin &&(
                    <>
                        <div>주문 관리</div>
                        <div>품목 관리</div>
                        <div>쿠폰 관리</div>
                    </>
                )}
            </>
        );
    }
    return(
        <>
            <h1>Home</h1>
            <h1>비로그인 화면</h1>
            <label>메뉴보기</label>
        </>
    );
}