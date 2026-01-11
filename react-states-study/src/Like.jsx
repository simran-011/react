import { useState } from "react"
export default function Like() {

    let [isLike, setIsLike] = useState(false);
    let [count, setCount] = useState(0);

    let updateLike = () => {
        setIsLike(!isLike)
    }
    let styles = {
        color: "red"
    }

    let updateCount = ()=> {
        setCount(count+1)
    }
    if (isLike == false) {
        return (

            <p onClick={updateLike}>
                <h3>{count}</h3>
                <h1 onClick={updateCount} ><i className="fa-regular fa-heart"></i></h1>
            </p>
        )
    } else {
        return (

            <p onClick={updateLike}>
                <h3>{count}</h3>
                <h1 ><i className="fa-solid fa-heart" style={styles}></i></h1>
            </p>
        )
    }

}
