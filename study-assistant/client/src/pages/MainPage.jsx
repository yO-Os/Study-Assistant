import Topics from '../ui/Topics'
import Study from '../ui/Study'
import FileIO from '../ui/FileIO'
import Input from '../ui/Input'
import '../Style/MainPage.css'
export default function MainPage({info}){
      //console.log(info.flashCard);
     return (
    <>
      <div className='MainPage'>

        <Input Visible={info.visible} hide={info.hide} name={info.title} handleNameChange={info.handleNameChange} description={info.description} handleDescriptionChange={info.handleDescriptionChange} onSave={info.save} titlePlaceHolder={info.titlePlaceHolder} descriptionPlaceHolder={info.descriptionPlaceHolder} headerPlaceHolderProp={info.headerPlaceHolder}/>

        <Topics show={info.show} fetchTopics={info.fetchTopics} topics={info.topics} deleteTopic={info.deleteTopic} editTopic={info.editTopic} openTopic={info.openTopic} handleDescriptionChangeEdit={info.handleDescriptionChangeEdit} handleNameChangeEdit={info.handleNameChangeEdit} titleEdit={info.titleEdit} descriptionEdit={info.descriptionEdit} call={info.call} />

        <div className='Centerview'>
        <Study flashCard={info.flashCard} mcq={info.mcq} titleEdit={info.titleEdit} descriptionEdit={info.descriptionEdit} changeIsCard={info.changeIsCard} handleContent={info.handleContent}/>
        <FileIO call={info.call} content={info.flashCard} handleFileChange={info.handleFileChange} generateContent={info.generateContent} generating={info.generating} deleteContent={info.deleteContent}/>
      </div>
      </div>
    </>
  )
}