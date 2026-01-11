import { useState } from "react"
import { genTicket, sum } from "./helper";
import './lottery.css'
import Ticket from './Ticket.jsx'
import Button from "./button.jsx";
export default function Lottery({n=3, winCondition}) {
    let [ticket, setTicket] = useState(()=>genTicket(n));

    let buyTicket = ()=> {
        setTicket(genTicket(n));
    }

    let isWinning = winCondition(ticket);
    return (
        <div >
        <h2 >Lottery Game!</h2>
        <div className="lottery">
        <Ticket ticket={ticket}/>
        </div>
        <br></br>
        <Button action={buyTicket}/>
        <h2>{isWinning && "Congratulations you won!"}</h2>
        </div>

    )
}