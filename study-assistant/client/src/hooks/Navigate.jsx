import React, { useState } from "react";
export default function useNavigate(){
    const [page,setPage]=useState('MainPage')

    const changePage=(newPage)=>{
        setPage(newPage);
    }

    return {page,changePage}
}