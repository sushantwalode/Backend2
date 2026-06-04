import { useEffect, useState } from 'react'
import axios from 'axios'
function App() {

  const [notes , setNotes] = useState([])

  // console.log("Hello World")
  // bina useEffect ke ye re-render hoga infinite chalega to isiliye useEffect lagao taki ye sirf ek bar hi execute ho.

  function fetchNotes(){
       axios.get('http://localhost:3000/api/notes')
      .then((res) => {
        setNotes(res.data.note)
      })
  }

  // jis bhi method ko call karna chahate ho axios.uska name likho .
  useEffect(() => {
    fetchNotes()
  },[])

  function handleSubmit(e){
    e.preventDefault()

    const {title,description} = e.target.elements
    console.log(title.value,description.value)

    axios.post("http://localhost:3000/api/notes",{
      title : title.value,
      description : description.value
    })
    .then((res)=>{
      console.log(res.data)

      fetchNotes()
    })

  }

  function handleDeleteNote(noteId){
    axios.delete(`http://localhost:3000/api/notes/${noteId}`)
      .then((res)=>{
        console.log(res.data)
        fetchNotes()
      })
    
  }
 
  function handleUpdateNote(noteId){
    axios.patch(`http://localhost:3000/api/notes/${noteId}`,{
      description : "Modified Description"
    })
    .then((res)=>{
      console.log(res.data)
      fetchNotes()
    })
  }
  return(
      <>
      <form className="note-create-form" onSubmit={handleSubmit}>
        <input name='title' type="text"  placeholder='Enter Title'/>
        <input name='description' type="text"  placeholder='Enter Description'/>
        <button>Create Note</button>
      </form>
      <div className="notes">
      {
        notes.map((note, index) =>{
          return <div className="note" key={index}>
          <h1>{note.title}</h1>
          <p>{note.description}</p>
         
          <div className="btns">
             <button onClick={()=>{handleDeleteNote(note._id)}}>Delete</button>
             <button onClick={()=>{handleUpdateNote(note._id)}} >Update</button>
          </div>
        </div>
        })
      }
        
      </div>
      </>
  )
}
export default App

// npm run build se frontend ka pura ka pura output hame sirf 3 file me deti hai ( HTML ,CSS, JAVASCRIPT )
