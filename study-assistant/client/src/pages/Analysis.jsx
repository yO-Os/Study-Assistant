import GeneralAnalysis from '../ui/GeneralAnalysis'
import Table from '../ui/Table'
import '../Style/Analysis.css'
import { useEffect } from 'react'

export default function useAnalytics({fetchTable,table,fetchAnalysis,analystics}){
    useEffect(()=>{
        fetchTable()
        fetchAnalysis()
        console.log(analystics);
    },[])
    
    return<>
    <div className='AnalysisBody'>
        <Table table={table}/>
        <GeneralAnalysis analystics={analystics}/>
    </div>
        
        
     </>
} 