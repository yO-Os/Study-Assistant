import '../Style/Friends.css'

export default function Friends(){
    return<>
        <div className="FriendsFrame">
            <div className="FriendsList">
                <div className='FriendsListHeader'>
                    <h2 className='FriendsTitle'>Friends</h2>
                    <input type="search" />
                    <div className='ButtonContainer'>
                        <button>+Add Friend</button></div>
                    </div>
                
            </div>

            <div className="Chat">
                <div className='FriendNameContainer'>
                    <h2 className='FriendName'> No chat selected</h2>
                </div>
            </div>

        </div>
    </>
}