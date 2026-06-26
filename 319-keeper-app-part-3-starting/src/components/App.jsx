import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";

function App() {

  const [noteList, changeNoteList] = useState([]);

  function addNote(note) {
    changeNoteList((previousList) => {
      return [...previousList, note]
    });
  }

  function removeNote(id) {
    changeNoteList((previousList) => {
      return previousList.filter((item, index) => {
        return index != id;
      })
    })
  }

  return (
    <div>
      <Header />
      <CreateArea onAdd={addNote} />
      {noteList.map((item, index) => {
        return <Note onDelete={removeNote} key={index} id={index} title={item.title} content={item.content} />
      })}
      <Footer />
    </div>
  );
}

export default App;
