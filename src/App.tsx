import { useState, useEffect } from 'react'
import './App.css'

type Note = { id: number, text: string }

function App() {
  const [text, setText] = useState<string>("");
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    chrome.storage.sync.get({ notes: [] }, (data: { notes: Note[] }) => {
      setNotes(data.notes);
    })
  }, [])

  useEffect(() => {
    chrome.storage.sync.set({ notes });
  }, [notes]);


  // Save notes to chrome storage
  const saveNote = () => {
    if (text.trim() === "") return;
    const newNote: Note = { id: Date.now(), text: text.trim() };
    setNotes(prev => [...prev, newNote]);
    setText("");
  }

  const deleteNote = (id: number) => {
    setNotes(prev => prev.filter((note) => note.id !== id));
  }

  return (
    <div className="flex flex-col justify-center items-center gap-2 p-4">
      <h1 className="text-[1.5rem] font-semi-bold">Notey</h1>
      
      <div className="flex gap-2">
        <input 
          className="p-2 border w-[16rem]" 
          type="text" 
          placeholder="Create a new note..."
          value={text} 
          onChange={(e) => setText(e.target.value)} 
        />
        <button 
          className="bg-blue-500 text-white py-2 px-4"
          onClick={saveNote}
        >
          Save
        </button>
      </div>

      <div className="flex flex-col gap-2"> 
        {notes.length === 0 && <p className="text-gray-500">No notes yet...</p>}
        {notes.map((note) => {
          return (
            <div className="flex gap-2" key={note.id}>
            
              <div key={note.id} className="flex gap-2 items-center w-[16rem] rounded-md bg-gray-200">
                <p className="px-4 py-2">{note.text}</p>
              </div>

              <button className="bg-red-500 text-white p-2" onClick={() => deleteNote(note.id)}>
                Delete
              </button>

            </div>
          )
        })}
      </div>
      
      
    </div>
  )
}

export default App
