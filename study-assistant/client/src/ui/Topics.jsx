import { useEffect } from 'react'
import '../Style/Topics.css'


export default function Topics({show,fetchTopics,topics,deleteTopic,editTopic,openTopic,handleDescriptionChangeEdit,handleNameChangeEdit,titleEdit,descriptionEdit,call}){
   useEffect(()=>{
     fetchTopics();
   },[])
   if (!topics) return <p>Loading topics...</p>;
    return <>
    <div className="Topics">
         <div className="TopicsHeaderContainer">
            <div className='TopicsHeaderTitleContainer'>
                <h3 className="TopicsTitle">Topics</h3>
                <div className="TopicsHeaderButtonContainer">
                    <button onClick={()=>call("Description","Title","Topic Info",true,false,"")}>
                        +Add Topics
                    </button>
                </div>
            </div>
            <hr />
            {
                topics.length>0?
                topics.map((item)=>(
                    <div key={item._id} className='Topic'>
                        <div className='info'>
                            <h3>{item.title}</h3>
                            <span>{item.description}</span>
                        </div>
                        <div className='ButtonContainer'>
                            <button onClick={()=>openTopic(item._id,true)}>open</button>
                            <button onClick={()=>deleteTopic(item._id)}>delete</button>
                        </div>

                    </div>
                )):<h2 style={{textAlign:'center'}}>No Topics yet</h2>
                
            }
        </div>
        <hr />
        <div className="TopicsFooterContainer">
            <h3 className="TopicsTitle">Edit Topics</h3>
            <form className="EditTopic">
                <input type="text" value={titleEdit} onChange={handleNameChangeEdit} />
                <label>Description</label>
                <input type="text" value={descriptionEdit} onChange={handleDescriptionChangeEdit}/>
                <div className='TopicsFooterButtonContainer'>
                    <button onClick={editTopic}>save</button>
                </div>
                
            </form>
        </div>
    </div>
   
    </>
}