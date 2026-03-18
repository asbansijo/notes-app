import Notes from "./Notes";
import AddNote from "./AddNote";


const NoteList = ({ notes, handleAddNote, handleDeleteNote, handleEditNote }) => {

  return (
    <div className="notes-grid">
        <AddNote handleAddNote={handleAddNote} />
        {notes.map((note) => (
          <Notes key={note.id} id={note.id} text={note.text} date={note.date} handleDeleteNote={handleDeleteNote} handleEditNote={handleEditNote} />
   
        ))}
        
    </div>
    
  )
}

export default NoteList;