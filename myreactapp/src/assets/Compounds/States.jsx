import React from "react";
import { useState } from "react";


function State (){

    const [count,Setcount]=useState(0);

 function handlechange(event){
    console.log(event.target.value);
    


 }

    return(
        <React.Fragment>
            <h2>Count:{count}</h2>
            <button onClick={()=>{
                Setcount(count+1);
            }} className="btn btn-primary"> 
            Click

            </button>

        <button onClick={()=>{
            alert("welcome to the block")
        }} className="btn btn-danger">
         click
        </button>
        <input type="text" onChange={handlechange}
        placeholder="Enter a name"/>






        </React.Fragment>
    )
}
export default State;