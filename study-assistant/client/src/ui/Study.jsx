import { useEffect, useState } from 'react'
import '../Style/Study.css'
function FlashCards({question,answer,isQuestion=true,handleContent,id}){
    
    return <>
        <div className="FlashCard">
            <h2>{!question?"No cards on this topic":isQuestion?question:answer}</h2>
            <div className='buttonContainerH'>
                <button style={{visibility:!isQuestion?'visible':'hidden'}} onClick={()=>handleContent(id,true)}>easy</button>
                <button style={{visibility:!isQuestion?'visible':'hidden'}} onClick={()=>handleContent(id,false)}>hard</button>
            </div>
            <span>Press Enter to flip. &lt;- -&gt; to navigate</span>
            

        </div>
        
    </>
}

export default function Study({flashCard,mcq,titleEdit,descriptionEdit,changeIsCard,handleContent}){
    const [index,setIndex]=useState(0)
    const [isQuestion,setIsQuestion]=useState(true);
    const progressWidth = flashCard.length > 0 ? ((index + 1) / flashCard.length) * 100 : 0;
    const handleContents=(id,isEasy)=>{
        handleContent(id,isEasy)
        setIsQuestion(true);
        setIndex((prev) => (prev < flashCard.length - 1 ? prev + 1 : 0));
    }
    useEffect(()=>{
        const handleKeyDown=(event)=>{
            if (event.key==="ArrowLeft"){
                setIndex((prev) => (prev > 0 ? prev - 1 : prev));
                setIsQuestion(true);
            }else if(event.key==="ArrowRight"){
                setIndex((prev) => (prev < flashCard.length - 1 ? prev + 1 : prev));
                setIsQuestion(true);
            }else if(event.key==="Enter"){
                setIsQuestion((prev) => !prev);
            }
        }
        window.addEventListener("keydown",handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown);
    })
    return <>
    <div className="StudyContainer">
        <div className="StudyHeader">
            <h2 className="StudyTitle" >{titleEdit} <span className="Description" >{descriptionEdit}</span></h2>
            <div className="StudyButtonContainer">
                <div className="ToolTip"> <button onClick={()=>changeIsCard(false)} style={{visibility:"hidden"}}>MCQ</button> <span className="ToolTipText">Multiple choice question</span></div> <button onClick={()=>changeIsCard(true)} style={{visibility:"hidden"}}>Flash Card</button></div>
                </div>
        <div className="StudyBody">
            {flashCard && flashCard.length > 0 ? (
                    <FlashCards 
                        question={flashCard[index]?.question} 
                        answer={flashCard[index]?.answer} 
                        isQuestion={isQuestion} handleContent={handleContents} id={flashCard[index]._id}
                        length={flashCard.length}
                        index={index}
                    />
                ) : (
                    <FlashCards />
                )}
                
            
        </div>
        
            <div style={{display:"flex", alignItems:'end', justifyContent:'center'}}>
                <div style={{
                width: '50%', 
                border: '1px solid lightSlateGrey', 
                height: '10px', 
                marginTop: '20px',
                borderRadius: '5px',
                overflow: 'hidden'
            }}> 
                <div style={{
                    width: `${progressWidth}%`, 
                    background: 'blue', 
                    height: '100%',
                    transition: 'width 0.3s ease' // Makes the bar slide smoothly
                }}></div>
            </div>
            {flashCard.length? index+1:0}/{flashCard.length?flashCard.length:0}
            </div>
        

    </div>
        
    </>
} 