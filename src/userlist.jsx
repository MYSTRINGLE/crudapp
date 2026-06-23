import React, {useState, useEffect} from "react";

function Userlist(){
    function handleClick(){
}

}


return(
    <>
    <h2>Users List</h2>
    <ul>
        {Users.map(user =>(
<li key={user.id}>
{user.name}, {user.email},{user.gender}
</li>
    

    
         )) }
    </ul>
    <  style ={{height:"45px"}}onClick={handleClick}>Click<button/>
    
    </>
)