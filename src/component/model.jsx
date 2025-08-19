import { createPortal } from "react-dom";
import { useEffect, useRef } from "react";
const Model = ({children,open,className = ''}) => {

    const dialog =useRef();
     useEffect(()=>{
        if(open){
            dialog.current.showModel();
        }

     },[open])

    return createPortal ( 
    <dialog ref={dialog} className={`modal${className}`}>
    {children}
    </ dialog>,document.getElementById('modal'));

}


export default Model;