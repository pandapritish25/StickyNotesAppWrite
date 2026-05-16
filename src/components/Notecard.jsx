import { useRef,useEffect, useState } from "react";
import Trash from "../icons/trash";


function Notecard( {note , isActivate, onActiveNoteId} ) {
    const colors = JSON.parse(note.colors);
    const body = JSON.parse(note.body);
    const mouseStartPos = useRef({ x: 0, y: 0 });
    const [position, setPosition] = useState(JSON.parse(note.position));
    const cardRef = useRef(null);
    
    function saveData(key, value) {
        console.log("Saving:", key, value);
        localStorage.setItem(key, JSON.stringify(value));
    }

    function mouseMove(e) {
    const dx = e.clientX - mouseStartPos.current.x;
    const dy = e.clientY - mouseStartPos.current.y;

    mouseStartPos.current = { x: e.clientX, y: e.clientY };

    setPosition((prev) => {
        let newX = prev.x + dx;
        let newY = prev.y + dy;

        newX = Math.max(0, newX);
        newY = Math.max(0, newY);

        return { x: newX, y: newY };
    });
}

  function mouseUp() {
    document.removeEventListener("mousemove", mouseMove);
    document.removeEventListener("mouseup", mouseUp);

    const newPosition = position; // just use the latest position
    saveData("position", newPosition);
  }
function mouseDown(e) {
    e.preventDefault();
    onActiveNoteId(note.$id);
    mouseStartPos.current.x = e.clientX;

    mouseStartPos.current.y = e.clientY;

    document.addEventListener("mousemove", mouseMove);

    document.addEventListener("mouseup", mouseUp);
  }

    const textareaRef = useRef(null);

    function autoGrow(textareaRef) {
        const {current} = textareaRef;

        // current.style.height = 'auto';
        // this what this does is like whenever you would be having a scroll heioght means to which 
        // level you can basically scroll and this would be giving you that value
        // thus you can be able to scroll and till that value this would be showing this you 
        current.style.height = 'auto';
        current.style.height = current.scrollHeight + "px";
    }
    useEffect(() => {
        autoGrow(textareaRef);
    }, []);
    return (
        <div ref={cardRef} className="card"
        style={
            {
                // adding the value inside the notes section for left and right values inside the array
                backgroundColor: colors.colorBody,
                left: `${position.x}px`,
                top: `${position.y}px`,
                zIndex: isActivate ? 2 : 1,
            }
        }>
            <div className="card-header"
                style={{backgroundColor: colors.colorHeader}}
                onMouseDown={mouseDown}
            >
                <Trash/>
            </div>
            
            <div className="card-body">
                <textarea 
                style={{
                    color: colors.colorText
                }}
                ref={textareaRef}
                onInput={() => {
                    autoGrow(textareaRef);
                }}
                onFocus={() => {
                    onActiveNoteId(note.$id);
                }}
                defaultValue={body}>
                </textarea>
            </div>
        </div>
    )

}
export default Notecard;