import {MdDeleteForever, MdEdit, MdCheck, MdClose} from 'react-icons/md';
import { useState } from 'react';

const Notes = ({ id, text, date, handleDeleteNote, handleEditNote }) => {

  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(text);

  const handleSave = () => {
    if (editedText.trim() === "") return;
    handleEditNote(id, editedText);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedText(text);   // reset to original
    setIsEditing(false);
  };
  return (
//     <div className="notes-card">
//         <span className="note-text">{text}</span>
//         <div className="note-footer">
//             <small className="timestamp">{date} </small>
//                 <MdDeleteForever onClick={()=> handleDeleteNote(id)} className="delete-icon" size="1.3em" />
//             </div>
//         </div>
//   )
<div className="notes-card">
      {isEditing ? (
        // ── Edit Mode ──
        <textarea
          className="note-edit-input"
          value={editedText}
          onChange={(e) => setEditedText(e.target.value)}
          autoFocus
        />
      ) : (
        // ── View Mode ──
        <span className="note-text">{text}</span>
      )}

      <div className="note-footer">
        <small className="timestamp">{date}</small>
        <div className="note-actions">
          {isEditing ? (
            <>
              {/* Save */}
              <MdCheck
                onClick={handleSave}
                className="save-icon"
                size="1.3em"
                title="Save"
              />
              {/* Cancel */}
              <MdClose
                onClick={handleCancel}
                className="cancel-icon"
                size="1.3em"
                title="Cancel"
              />
            </>
          ) : (
            <>
              {/* Edit */}
              <MdEdit
                onClick={() => setIsEditing(true)}
                className="edit-icon"
                size="1.3em"
                title="Edit"
              />
              {/* Delete */}
              <MdDeleteForever
                onClick={() => handleDeleteNote(id)}
                className="delete-icon"
                size="1.3em"
                title="Delete"
                style={{ color: 'black' }}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Notes