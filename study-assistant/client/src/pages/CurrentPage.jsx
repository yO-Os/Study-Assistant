import MainPage from './MainPage'
import Analysis from './Analysis'
import Friends from './Friends'
import useInfo from '../hooks/Info'
import useAnalytics from '../hooks/analytics'
import useFriends from '../hooks/friends'
import Nav from './Nav'
import useAuthentication from '../hooks/authentication';
import Login from './Login'

import { useEffect } from 'react'

export default function CurrentPage({ page }) {
    const authenticat=useAuthentication();
    const info = useInfo(authenticat.userName);
    const analytics = useAnalytics(authenticat.userName);
    const friends = useFriends(authenticat.userName);
    console.log("auth ",authenticat.userName);

    useEffect(() => {
        if (page === "Friends" && info.userName) {
            friends.getFriends(info.userName);
            
        }
    }, [page, info.userName]); 

    if (page === "Login") {
        return <Login authenticat={authenticat}/>;
    }

    
    return (
        <>
            <Nav logOut={authenticat.logout}/>
            {page === "MainPage" && <MainPage info={info} />}
            
            {page === "Analysis" && (
                <Analysis 
                    fetchTable={analytics.fetchTable} 
                    table={analytics.table} 
                    fetchAnalysis={analytics.fetchGeneralAnalysis} 
                    analystics={analytics.GeneralAnalytics} 
                />
            )}
            
            {page === "Friends" && (
                <Friends 
                    shareRecipient={info.shareRecipient}
                    setShareRecipient={info.setShareRecipient}
                    selectedTopicId={info.selectedTopicId}
                    setSelectedTopicId={info.setSelectedTopicId}
                    topics={info.topics}
                    handleShare={info.handleShare}
                    shareTopicWithUser={info.shareTopicWithUser}
                    currentUser={authenticat.userName}
                    friend={friends.friend}
                    friends={friends.friends} 
                    searchFriend={friends.searchFriend} 
                    addFriend={friends.addFriend} 
                    respondToRequest={friends.respondToRequest} 
                    getFriend={friends.getFriend} 
                    removeFriend={friends.removeFriend}
                    resendRequest={friends.resendRequest}
                    handleSearch={friends.handleSearch}
                />
            )}
        </>
    );
}