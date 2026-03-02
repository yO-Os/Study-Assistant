import { useState } from 'react';
import '../Style/Friends.css'
import { FaSearch } from "react-icons/fa";

export default function Friends({
    shareRecipient,
    setShareRecipient,
    selectedTopicId,
    setSelectedTopicId,
    topics,
    handleShare ,
    shareTopicWithUser,
    currentUser,
    friend,
    friends, 
    searchFriend, 
    addFriend, 
    respondToRequest, 
    getFriend, 
    removeFriend ,
    resendRequest,
    handleSearch
}) {
    const handleSharing=async(item)=>{
        const targetName = item.userName1 === currentUser ? item.userName2 : item.userName1;
        setShareRecipient(targetName);
        await getFriend(item._id)
        
    }
    return (
        <div className="FriendsFrame">
            <div className="FriendsList">
                <div className='FriendsListHeader'>
                    <h2 className='FriendsTitle'>Friends</h2>
                    <input type="search" placeholder="Search users..."  onChange={handleSearch}/>
                    <div className='ButtonContainer'>
                        <button onClick={searchFriend}><FaSearch /></button>
                    </div>
                </div>

                {friends.map((item) => {
                    
                    const displayName = (item.userName1 === currentUser ? item.userName2 : item.userName1) || item.name;
                    return (
                        <div className='Friends' key={item._id || displayName}>
                            <div className='info'>
                                <h3>{displayName}
                            </h3>
                            <span className="status-label">
                                {item.status ? item.status : "request not sent"}
                            </span>
                            </div>
                            
                            
                            <div className='ButtonContainer'>
                                {!item.status ? (
                                    <button onClick={() => addFriend(item.name)}>add friend</button>
                                ) : item.status === "pending" ? (
                                    item.isSender ? (
                                        <span>Sent...</span>
                                    ) : (
                                        <>
                                            <button onClick={() => respondToRequest( item._id, true,currentUser,displayName)}>accept</button>
                                            <button onClick={() => respondToRequest( item._id, false,currentUser,displayName)}>reject</button>
                                        </>
                                    )
                                ) : item.status === "accepted" ? (
                                    <>
                                        <button onClick={() => handleSharing(item)}  >open</button>
                                        <button onClick={() => removeFriend(item._id)}>remove</button>
                                    </>
                                ) : (
                                    
                                    <>
                                        <button onClick={() => resendRequest(item._id,displayName)}>resend</button>
                                        <button onClick={() => removeFriend(item._id)}>remove</button>
                                    </>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="Chat">
    <div className='FriendNameContainer'>
        <h2 className='FriendName'>Share Content</h2>
        
        <div className="ShareControls" style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
            
            
            <select 
                className="TopicDropdown"
                value={selectedTopicId}
                onChange={(e) => setSelectedTopicId(e.target.value)}
                style={{ padding: '8px', borderRadius: '5px', border: '1px solid #ddd' }}
            >
                <option value="">-- Choose a Topic to Share --</option>
                {topics.map((t) => (
                    <option key={t._id} value={t._id}>
                        {t.title}
                    </option>
                ))}
            </select>

            <div style={{ display: 'flex', gap: '5px' }}>
                <input 
                    type="text" 
                    placeholder="Friend's username..." 
                    value={shareRecipient}
                    onChange={(e)=>setShareRecipient(e.target.value)}
                    style={{ flex: 1, padding: '8px', borderRadius: '5px', border: '1px solid #ddd' }
                }
                />
                <button 
                    onClick={handleShare}
                    style={{ 
                        padding: '8px 15px', 
                        backgroundColor: '#6200ea', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '5px',
                        cursor: 'pointer' 
                    }}
                >
                    Send
                </button>
            </div>

        </div>
    </div>
</div>

        </div>
    );
}