import React, { use } from 'react'
import { useState, useEffect, useRef } from "react";
import NoteList from './components/NoteList';
import Header from './components/Header';

import './App.css';
import Search from './components/Search';

const App = () => {
  const [notes, setNotes] = useState([
    { id: 1, text: "Note 1", date: "11/12/2024" },
    { id: 2, text: "Note 2", date: "11/13/2024" },
    { id: 3, text: "Note 3", date: "11/14/2024" },
    { id: 4, text: "Note 4", date: "11/15/2024" }
  ]);

  const addNote = (text) => {
    const date = new Date();
    const newNote = {
      id: Math.floor(Math.random() * 10000),
      text: text,
      date: date.toLocaleDateString()
    };
    const newNotes = [...notes, newNote];
    setNotes(newNotes);
  }

  const [searchText, setSearchText] = useState(""); 
  const isFirstRender = useRef(true);

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("react-notes-app-data"));
    if (savedNotes) setNotes(savedNotes);
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    localStorage.setItem("react-notes-app-data", JSON.stringify(notes));
  }, [notes]);


  const deleteNote = (id) => {
    const newNotes = notes.filter((notes) => notes.id !== id); 
    setNotes(newNotes);
  }

  const editNote = (id, newText) => {
    setNotes(notes.map((note) =>
      note.id === id
        ? { ...note, text: newText, date: new Date().toLocaleDateString() }
        : note
    ));
  };

  return (
    <div className='container'>
      <Header />
      <Search handleSearchNote={setSearchText} />
      <NoteList notes={notes.filter((note) => note.text.includes(searchText))} 
                handleAddNote={addNote} 
                handleDeleteNote={deleteNote} 
                handleEditNote={editNote}/>
    </div>
  )
}

export default App;