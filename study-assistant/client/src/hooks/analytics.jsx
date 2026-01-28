import { useState } from "react";
import api from "../services/api.js";

export default function useAnalytics(userName){
    const [table,setTable]=useState([])
    const [GeneralAnalytics,setGeneralAnalytics]=useState([])
    const fetchTable=  async()=>{
        try{
            const content=await api.get(`/analysis/getTable/${userName}`)
            setTable(content.data)
        }
        catch(err){
            alert(err)
        }
        
    }
    const fetchGeneralAnalysis=async()=>{
        try{
            const analytics=await api.get(`/analysis/getAnalytics/${userName}`)
            const data=analytics.data[0]?analytics.data:[]
            setGeneralAnalytics(data);
        }catch(err){
            alert(err)
        }
    }
    return {table,fetchTable,fetchGeneralAnalysis,GeneralAnalytics}
}