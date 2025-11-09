import {Link, Outlet} from 'react-router';
import Header from '../components/Header';
export default function RootLayout(){
    return(
            <>
                <Header/>
                <Outlet />
                <footer><Link to='/'>Home</Link></footer>
            </>
        );

}