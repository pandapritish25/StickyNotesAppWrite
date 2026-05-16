function Notecard( {note} ) {
    let position = JSON.parse(note.position);
    const colors = JSON.parse(note.colors);
    const body = JSON.parse(note.body);
    return (
        <div>
            <h1>Position : {position.x}, {position.y}</h1>
        </div>
    )

}
export default Notecard;