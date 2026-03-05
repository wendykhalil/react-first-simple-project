import React, { useState } from 'react'
import './counter.css'

function Counter() {
    const [counter, setcounter] = useState(0)
    return (
        <>
        
        <div className="counter_box">
            <div>counter app </div>
            <h1>{counter}</h1>
            <div className="btn">
                <button  onClick={()=>setcounter(counter - 1)} >-</button>
                <button onClick={()=>setcounter(0)} >Rest</button>
                <button onClick={()=>setcounter(counter+1)} >+</button>
            </div>
        </div>
        </>

    )
}

export default Counter