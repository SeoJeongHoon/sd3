import {Link} from 'react-router';
import {useMainStore} from '../store/mainStore';
//import {axiosInstance} from '../api/axiosInstance';
//import axios from 'axios';
export default function Header(){
    //const user=useMainStore((state)=>state.user);
    //const name=user?.username;//이거만 잠깐 바꿈
    const name=useMainStore((state)=>state.name);
    //const unsetLogin=useMainStore((state)=>state.unsetLogin);
    const isLogin=useMainStore((state)=>state.isLogin);
    const logout=useMainStore((state)=>state.setLogoutT);
    const handleLogout= async ()=>{
        logout();
        /*
        try{
            const {status}=await axiosInstance.post('/logout');
            if(status===200){
                unsetLogin();
            }else {
                throw new Error('로그아웃에 실패했습니다.');
            }
        }
        catch(error){
            if(axios.isAxiosError(error)){const msg=error.response?.data?.message ?? error.message; alert(msg);}
            else if(error instanceof Error){alert(error.message);}
            else{alert("알 수 없는 이유로 실패했습니다.");}
        }
*/
    }
    if(isLogin){
        return(
            <>
                <header>{name}님 환영합니다. <Link to='/Info'>정보</Link> <Link to='/' onClick={handleLogout}>로그아웃</Link></header>
            </>
        );
    }
    return(
        <>
            <header><Link to='/Signup'>회원가입</Link> <Link to='/Signin'>로그인</Link></header>
        </>
    );
}