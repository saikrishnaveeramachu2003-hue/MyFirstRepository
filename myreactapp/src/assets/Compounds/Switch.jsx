import React from "react";
import {useState } from "react";

function Switch(){
    const[likes,Setlikes]=useState(300);
    let videos=["react.js","javascript","bootstrap","Css","Html"];
    
 
    return(
        <React.Fragment>
            <h2>Likes:{likes}</h2>
            <button onClick={()=>{
                Setlikes(likes+10)

              }  }>
                Click
                

            </button>
            
            { videos.map((video)=>{
                return(
                    <ul>
                    <li>{video}</li>
                    </ul>
                )

            }
            )}

        </React.Fragment>
    )

}
export default Switch;