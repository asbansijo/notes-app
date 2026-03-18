import { useState } from "react"

const AddNote = ({ handleAddNote }) => {
  const [noteText, setNoteText] = useState("")

  const handleChange = (event) => {
    setNoteText(event.target.value)
  }

  const handleSaveClick = () => {
    if (noteText.trim().length > 0) {
      handleAddNote(noteText);
      setNoteText("");
    }

    
}

  return (
    <div className="notes-card new">
        <textarea className="note-text-box" rows="8" cols="10" placeholder="Type to add a note..." value={noteText} onChange={handleChange}></textarea>
        <div className="note-footer">
 
            <button className="save-btn" onClick={handleSaveClick}>Add Note+</button>
        </div>
    </div>
  )
}

export default AddNote