import { useState } from "react"
import './comment.css'
export default function Comments() {
    let [comments, setComments] = useState([{ username: "simran", remarks: "great!", rating: 5 }])
    return (
        <div>

            <h4>All Comments!</h4>
            <div className="comment">
                <span>{comments[0].remarks}</span>
                &nbsp;<br></br>
                <span>({comments[0].rating})</span>
                <br></br>
                <span>-{comments[0].username}</span>
            </div>
        </div>
    )
}
