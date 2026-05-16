import { useState } from "react";
import { fakeData as notes} from "../assets/fakeData";
import Notecard from "../components/Notecard";

// now for basically having the values from the database or the state i would be 

function NotesPage() {
    const [activateNoteId , setActiveNoteId] = useState(null);
    // thus inside this function , you are basically returning the value and you are mapping the notes into a card
    // and then you are having the value as note and also the key as id and in this maner you are mapping all the values.
    return (
        <div>
            {notes.map(note=>(
                <Notecard note={note} key={note.$id}
                isActivate={note.$id===activateNoteId}
                onActiveNoteId={setActiveNoteId}/>
            ))}
        </div>
    )
}
export default NotesPage;