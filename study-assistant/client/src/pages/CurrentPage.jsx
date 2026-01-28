import MainPage from './MainPage'
import Analysis from './Analysis'
import Friends from './Friends'
import useInfo from '../hooks/Info'
import useAnalytics from '../hooks/analytics'

export default function CurrentPage({page}){
    const info=useInfo();
    const analytics=useAnalytics(info.userName)
    if (page==="MainPage"){
        return <MainPage info={info}/>
    }else if(page==="Analysis"){
        return <Analysis fetchTable={analytics.fetchTable} table={analytics.table} fetchAnalysis={analytics.fetchGeneralAnalysis} analystics={analytics.GeneralAnalytics}/>
        
    }else if(page==="Friends"){
        return <Friends/>
    }
}