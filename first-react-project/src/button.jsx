function handleClick(event) {
    event.preventDefault();
    console.log("hello")


}

function handleMouseOver() {
    console.log("bye")
}



export default function Button() {
    return (
        <form onSubmit={handleClick}>
            <input placeholder="type something" />
            <button>Submit</button>
        </form>
    )
}
