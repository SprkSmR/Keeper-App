import React, { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { Fab } from "@mui/material";
import { Zoom } from "@mui/material";

function CreateArea(props) {
  const [noteEntry, changeEntry] = useState({
    title: "",
    content: ""
  });

  const [focusState, changeFocus] = useState(false);

  function handleFormChange(event) {
    const {name, value} = event.target;

    changeEntry((previousEntry) => {
      return ({
        ...previousEntry,
        [name]: value
      });
    })
  } 

  function handleSubmit(event) {
    event.preventDefault();
    props.onAdd(noteEntry);
    changeEntry({
      title: "",
      content: ""
    })
  }

  function switchFocus() {
    changeFocus((previousFocus) => {
      return !previousFocus;
    })
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        {focusState &&<input 
          onChange={handleFormChange} 
          name="title" placeholder="Title" 
          value={noteEntry.title}/>
        }
        <textarea 
          onFocus={switchFocus} 
          onChange={handleFormChange}
          name="content" 
          placeholder="Take a note..." 
          rows={focusState ? 3 : 1} 
          value={noteEntry.content} 
        />

        {focusState &&<Zoom in={focusState}>
          <Fab>
            <AddIcon />
          </Fab>
        </Zoom>}
      </form>
    </div>
  );
}

export default CreateArea;
