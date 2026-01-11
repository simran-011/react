import { useState } from "react"

export default function LudoBoard() {
    let [moves, setMoves] = useState({ red: 0, blue: 0, green: 0, yellow: 0 })
    let updateBlue = () => {
        setMoves((prevMove)=> {
            return {...prevMove, blue: prevMove.blue+1}
        })
    }
    let updateRed = () => {
        setMoves((prevMove)=> {
            return {...prevMove, red: prevMove.red+1}
        })
    }
    let updateGreen = () => {
        setMoves((prevMove)=> {
            return {...prevMove, green: prevMove.green+1}
        })
    }
    let updateYellow = () => {
        setMoves((prevMove)=> {
            return {...prevMove, yellow: prevMove.yellow+1}
        })
    }
    return (
        <>
            <h3>Game Begins!</h3>
            <p>Blue Count: {moves.blue}</p>
            <button style={{backgroundColor: "blue"}} onClick={updateBlue}>+1</button>
            <p>Red Count: {moves.red} </p>
            <button style={{backgroundColor: "red"}} onClick={updateRed}>+1</button>
            <p>Green Count: {moves.green}</p>
            <button style={{backgroundColor: "green"}} onClick={updateGreen}>+1</button>
            <p>Yellow Count: {moves.yellow}</p>
            <button style={{backgroundColor: "yellow" , color:"black"}} onClick={updateYellow}>+1</button>
        </>
    )
}
