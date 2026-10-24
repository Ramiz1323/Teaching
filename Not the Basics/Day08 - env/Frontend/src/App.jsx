import React, { useState } from "react";
import axios from "axios";


const App = () => {
  const [notes, setNotes] = useState([]);

  function handleViewAllNotes() {
    axios.get("http://localhost:3000/api/notes/all").then((response) => {
      // console.log(response.data);
      setNotes(response.data.allNotes);
      // console.log(notes);
    });
  }

  return (
    <div>
      <button
        onClick={handleViewAllNotes}
        className="bg-blue-500 p-2 rounded-lg"
      >
        View All Notes
      </button>
      
        {notes.map((notes) => {
          return <div key={notes._id} className="card">
            <h1>{notes.title}</h1>
            <p>{notes.description}</p>
          </div>
        })}
      

    </div>
  );
};

export default App;
