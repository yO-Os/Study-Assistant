import '../Style/Nav.css'
export default function Nav({changePage}){
    return <>
        <nav className="NavHeader">
            <div className="NavHeaderTitle">
                <h2 >Study-Assistant <span>Study smart</span></h2>
            </div>
            <div className="NavButtonContainer">

                <button onClick={()=>changePage("MainPage")}>Study</button>
                <button onClick={()=>changePage("Analysis")}>Analysis</button>
                <button onClick={()=>changePage("Friends")}>Friends</button>
                <button>Setting</button>
            </div>
        </nav>
    </>
}