
import Login from './../Pages/Login/Login';
import Home from './../Pages/Home/Home';
import { Navigate } from 'react-router-dom';

export function ProtectRouting(props) {

    if(localStorage.getItem("token")){
        return props.children
    }else{
        return <Navigate to = {'/login'}/>
    }
    
}