import React,{ useState } from "react";
import { compress } from '@quicktoolsone/pdf-compress';
import api from "../services/api.js";
export default function useInfo(userName){
    console.log("useInfo ",userName);
    const [visible,setVisible]=useState('hidden');
    const [title,setTitle]=useState('');
    const [description,setDescription]=useState('');
    const [topics,setTopics]=useState([]);
    const [topicId,setTopicId]=useState("");
    const [flashCard,setFlashCard]=useState([]);
    const [mcq,setMCQ]=useState([]);
    const [titleEdit,setTitleEdit]=useState('No Topic selected');
    const [descriptionEdit,setDescriptionEdit]=useState('select Topic');
    const [titlePlaceHolder,setTitlePlaceHolder]=useState('')
    const [generating,setGenerating]=useState('Generate Flash Cards & MCQ')
    const [descriptionPlaceHolder,setDescriptionPlaceHolder]=useState('')
    const [headerPlaceHolder,setHeaderPlaceHolder]=useState('')
    const [isTopic,setIsTopic]=useState(true);
    const [file,setFile]=useState(null)
    const [isCard,setIscard]=useState(true);
    const [isAddCard,setIsAddCard]=useState(true)
    const [cardId,setCardId]=useState("")
    const [sharedTopics, setSharedTopics] = useState([]);

    const handleNameChange=(input)=>setTitle(input);
    const handleDescriptionChange=(input)=>setDescription(input);
    const convertToBase64 = (fileOrBlob) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(fileOrBlob);
        reader.onload = () => {
            // Get string after the comma (removes "data:application/pdf;base64,")
            const base64String = reader.result.split(",")[1];
            resolve(base64String);
        };
        reader.onerror = (error) => reject(error);
    });
};
    const handleNameChangeEdit=(event)=>{   
        setTitleEdit(event.target.value);
    }
    const handleDescriptionChangeEdit=(event)=>{
        setDescriptionEdit(event.target.value);
    }
    const call=(descriptionPlaceHolderProp,titlePlaceHolderProp,headerPlaceHolderProp,isTopicProp,isAddCardProp,id)=>{
        setTitlePlaceHolder(titlePlaceHolderProp);
        setDescriptionPlaceHolder(descriptionPlaceHolderProp);
        setHeaderPlaceHolder(headerPlaceHolderProp);
        setIsTopic(isTopicProp);
        setIsAddCard(isAddCardProp);
        setCardId(id);
        show();
    }
    const show=()=> {
        setVisible('visible');
        setTitle('');
        setDescription('');
    }
    const hide=()=>{
        setVisible('hidden');
        setTitle('');
        setDescription('');
    } 
    const save=async ()=>{
        if(isTopic){
            try{
                await api.post("/mainPage/addTopic",{
                    userName,
                    title,
                    description
                }
                )
                hide();
                fetchTopics();
             }catch(err){
                console.error(err);
            }
        }else{
            if(isCard){
                if(isAddCard){
                    try{
                        await api.post("/mainPage/addCards",{
                            topicId:topicId,
                            question:title,
                            answer:description
                        }
                        )
                        hide();
                        openTopic(topicId,false);
                        alert("cards Added")
                    }catch(err){
                        console.error(err);
                    }
                }else{
                    try{
                        await api.put("/mainPage/editCard",{
                            cardId:cardId,
                            question:title,
                            answer:description
                        }
                        )
                        hide();
                        openTopic(topicId);
                        alert("cards Edited")
                    }catch(err){
                        console.error(err);
                    }
                }
            }
            
        }
        
        
    }
    const fetchTopics=async()=>{
        if (!userName) return;
            try{
                const response=await api.get(`/mainPage/getTopics/${userName}`);
                setTopics(response.data)
                console.log(response.data);
            }catch(err){
                alert(err);
            }
    }
    const deleteTopic =async(id)=>{
        try{
            await api.delete(`/mainPage/deleteTopic/${id}`);
            setFlashCard([])
            fetchTopics();
        }catch(err){
            alert(err);
        }
    } 
    const editTopic=async(e)=>{
        if (e) e.preventDefault();
        try{
            await api.put(`/mainPage/editTopic`,{
                topicId,
                titleEdit,
                descriptionEdit
            });
            fetchTopics();
            alert("updated successfuly!!")
        }catch(err){
            alert(err);
        }
    }
    const openTopic=async(id,open)=>{
        try{
            const content= await api.get(`/mainPage/getContent/${id}/${open}`);
            const selected=topics.find(item=>item._id===id);
            setTitleEdit(selected.title);
            setDescriptionEdit(selected.description);
            setTopicId(id);
            setFlashCard(content.data.flashCard);
            setMCQ(content.data.mcq);
        }catch(err){
            alert(err)
        }
    }

    const handleFileChange = (e) => {
    const pdf = e.target.files[0];
    if (!pdf) return;
    
    console.log("File selected:", pdf.name);
    setFile(pdf); 
};

const generateContent = async () => {
    if (!file) return alert("Please upload a file");
    if (!topicId) return alert("Select a topic");

    setGenerating('Generating...');

    // Use FormData to send the REAL file object, not a string
    const formData = new FormData();
    formData.append("file", file); // The 'file' from your state
    formData.append("topicId", topicId);

    try {
        await api.post("/mainPage/generateContent", formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });

        setGenerating("Generate Flash Cards & MCQ");
        await openTopic(topicId, false);
        alert("Done! Go check your cards.");
    } catch (err) {
        setGenerating("Generate Flash Cards & MCQ");
        alert(err.response?.data?.error || err.message);
    }
};
    const deleteContent=async(contentId)=>{
        try{
            if (isCard){
                await api.delete(`/mainPage/deleteCard/${contentId}/${topicId}`);
            }else{
                await api.delete(`/mainPage/deleteMCQ/${contentId}/${topicId}`);
            }
            openTopic(topicId,false);
            
        }catch(err){
            alert(err)
        }
    }
    const handleContent=async(contentId,isEasy)=>{
        try{
            await api.put(`/mainPage/handleContent/${contentId}/${isEasy}`)
        }catch(err){
            alert(err.message)
        }
    }
    const changeIsCard=(isCrd)=>{
        setIscard(isCrd);
    }
    
// Add this state to your useInfo hook
const [shareRecipient, setShareRecipient] = useState('');


const shareTopicWithUser = async () => {
    try {
        if (!topicId) return alert("Please select a topic folder first!");
        if (!shareRecipient) return alert("Please enter a username to share with.");

        await api.post("/share/send", {
            topicId: topicId,
            senderName: userName,
            recipientName: shareRecipient
        });

        alert(`Topic shared with ${shareRecipient}!`);
        setShareRecipient(''); // Clear input after success
    } catch (err) {
        alert(err.response?.data?.error || "Sharing failed");
    }
};


const fetchSharedTopics = async () => {
    if (!userName) return;
    try {
        const response = await api.get(`/share/received/${userName}`);
        setSharedTopics(response.data);
    } catch (err) {
        console.error("Error fetching shared topics:", err);
    }
};
// Inside your useInfo hook
const [selectedTopicId, setSelectedTopicId] = useState(""); 

const handleShare = async () => {
    try {
        if (!selectedTopicId) return alert("Please select a topic to share");
        if (!shareRecipient) return alert("Please enter your friend's username");

        await api.post("/share/send", {
            topicId: selectedTopicId,
            senderName: userName,
            recipientName: shareRecipient
        });

        alert("Topic shared successfully!");
        setShareRecipient(""); // Reset input
    } catch (err) {
        alert(err.response?.data?.error || "Sharing failed");
    }
};

// Return selectedTopicId, setSelectedTopicId, shareRecipient, setShareRecipient, handleShare

    
    return{selectedTopicId, setSelectedTopicId, shareRecipient, setShareRecipient,handleShare,shareRecipient,fetchSharedTopics,shareTopicWithUser,visible,show,hide,title,handleNameChange,description,handleDescriptionChange,save,fetchTopics,topics,deleteTopic,editTopic,openTopic,flashCard,mcq,handleDescriptionChangeEdit,handleNameChangeEdit,titleEdit,descriptionEdit,titlePlaceHolder,descriptionPlaceHolder,headerPlaceHolder,call,handleFileChange,generateContent,generating,userName,deleteContent,changeIsCard,handleContent};
}