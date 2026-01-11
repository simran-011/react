import { useState } from "react"
export default function Counter() {

    let [count, setCount] = useState(0);

    function countInc() {
        setCount((curr)=> {
            return curr+1
        });
        setCount((curr)=> {
            return curr+1
        });
        
    }





    return (
        <div>
            <button onClick={countInc}>
                count: {count}
            </button>
        </div>
    )
}
