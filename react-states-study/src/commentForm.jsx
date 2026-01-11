import { useState } from "react"
export default function Comment() {
    let [formData, setFormData] = useState({ username: "", remarks: "", rating: 5 })

    let handleInput = (event) => {
        event.preventDefault();
        setFormData((currData) => {
            currData[event.target.name] = event.target.value;
            return { ...currData }
        })
    }

    let handleSubmit = (event) => {
        event.preventDefault();
        console.log(formData);
        setFormData({ username: "", remarks: "", rating: 5 })
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <h4>Give ur feedback!</h4>
                <label htmlFor="username">username: </label>
                <input placeholder="enter username" type="text" value={formData.username} onChange={handleInput} name="username" id="username" />

                <br></br><br></br>
                <label htmlFor="remarks">remarks: </label>
                <textarea placeholder="add remarks" value={formData.remarks} onChange={handleInput} name="remarks" id="remarks">Remarks</textarea>

                <br></br><br></br>
                <label htmlFor="rating">rating: </label>
                <input placeholder="give ratings" type="number" min={1} max={5} value={formData.rating} onChange={handleInput} name="rating" id="rating"/>
                <br></br><br></br>


                < button>Add comment</button>
            </form>
        </div>
    )
}
