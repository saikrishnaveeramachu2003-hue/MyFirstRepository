import React from "react";

import { team } from "../../Data/Data";
import Switch from "./Switch";
function Compound1(){
   
    return(
        <React.Fragment>
            <div className="container">
            <table className="table table-bordered table-striped table-hover ">
                <thead className="table table-dark">
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Role</th>
                        <th>Profile</th>
                    </tr>
                </thead>
                <tbody>
                    {team.map((members)=>{
                        return(
                            <tr>
                                <td>{members.id}</td>
                                <td>{members.name}</td>
                                <td>{members.role}</td>
                                <td><img src={members.image} alt="Employee Profile"
                                  width="80"
            height="80"
            style={{ objectFit: "cover", borderRadius: "50%" }}
                                
                                /></td>
                            </tr>

                        )
                    })}
                </tbody>
                 </table>
            
           </div>
           <Switch/>
          
        </React.Fragment>
    )
    
}
export default Compound1;