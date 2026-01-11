
import './App.css'
import Counter from './Counter'
import Like from './Like'
import LudoBoard from './LudoBoard'
import Todo from './todo'
import Lottery from './lottery'
import TicketNum from './ticketNum'
import Ticket from './Ticket'
import { sum } from './helper'
import Form from './form'
import Comment from './commentForm'
import Comments from './Comment'
function App() {
  let winCondition = (ticket)=> {
    return sum(ticket) === 15;
  }
  return (
    <>
      <Comments/>

    </>
  )
}

export default App
