import '../Style/FileIO.css'


export default function FileIO({call,content,handleFileChange,generateContent,generating,deleteContent}){
    
    return <>
    <div className="CenterViewFooter">
            <div className="ResourceContainerHeader">
                <h2>Cards</h2>
                <button onClick={()=>call("answer","question","FlashCard Info",false,true,"")}>+Add Cards</button>
            </div>
        
        <hr />
        <div className='ResourceContainerBody'>
            {
            content.map((item)=>(
                <div key={item._id} className='contentItem'>
                    <div className='contentItemContainer'>
                        <h3>{item.question}</h3>
                    <span>{item.answer}</span>
                    </div>
                    <div className='buttonContainer'>
                        <button onClick={()=>call("answer","question","FlashCard Info",false,false,item._id)}>edit</button>
                        <button onClick={()=>deleteContent(item._id)}>delete</button>
                    </div>
                    

                </div>
            ))
        }
        </div>
        
        
        <div className='file'><input type="File" onChange={handleFileChange} /><button onClick={generateContent}>{generating}</button></div>
        
        
    </div>
        
    </>
}