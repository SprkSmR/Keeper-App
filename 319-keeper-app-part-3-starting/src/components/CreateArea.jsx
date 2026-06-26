import React, { useState } from "react";

function CreateArea(props) {
  const [noteEntry, changeEntry] = useState({
    title: "",
    content: ""
  });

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

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input onChange={handleFormChange} name="title" placeholder="Title" value={noteEntry.title}/>
        <textarea onChange={handleFormChange} name="content" placeholder="Take a note..." rows="3" value={noteEntry.content} />
        <button>Add</button>
      </form>
    </div>
  );
}

export default CreateArea;
