import { useEffect, useState } from "react";
import "../style.css";
function Footer(){


    const [date,setDate]=useState("");

    useEffect(()=>{
            const handleDate = setInterval(()=>setDate(new Date().toLocaleString("en-IN")),1000)

            return ()=> clearInterval(handleDate)
    },[])

    return(
        <>
        
        <footer>
        <p>© 2025 MyShop. All Rights Reserved.</p>
        <p>Date: {date}</p>
        </footer>
        
        </>
    )
}
export default Footer