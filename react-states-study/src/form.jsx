import { useState } from "react"



export default function Form() {

    // let [name, setName] = useState("");
    // let handleNameChange = (event) => {
    //     console.log(event.target.value)
    //     setName(event.target.value);
    // }

    let [formData, setFormData] = useState({ username: "", password: "" })

    let handleInput = (event)=> {
        let fieldName = event.target.name;
        let newVal = event.target.value;
        setFormData((currData)=> {
            currData[fieldName] = newVal;
            return {...currData}
        })
    }

    let handleSubmit = (event)=> {
        event.preventDefault()
        // console.log(formData)
        setFormData({username: "", password: ""})
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="username">username: </label>
            <input placeholder="enter your username" value={formData.username} onChange={handleInput} id="username" type="text" name="username"/>


            <br></br><br></br>

            <label htmlFor="password">password </label>
            <input placeholder="enter password" value={formData.password} onChange={handleInput} id="password" type="password" name="password" />
            <button>Submit</button>
        </form>
    )
}

