import '../Style/Input.css'

export default function Input({Visible,hide,name,handleNameChange,description,handleDescriptionChange,onSave,titlePlaceHolder,descriptionPlaceHolder,headerPlaceHolderProp}){
    return<>
        <div  className="TopicInfo" style={{visibility:Visible}}>
            <div className="Title">{headerPlaceHolderProp}</div>
            <label htmlFor="Name">
                {titlePlaceHolder}
            <input type="text" id='Name' value={name} onChange={handleNameChange}/></label>
            <label htmlFor="Description">{descriptionPlaceHolder}
            <input type="text" id='Description' value={description} onChange={handleDescriptionChange}/></label>
            <div className='ButtonContainer'>
                <button onClick={onSave}>save</button>
                <button onClick={hide}>cancel</button>
            </div>
        </div>
    </>
 
}