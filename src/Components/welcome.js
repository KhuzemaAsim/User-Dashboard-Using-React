import React from "react";

const username="Khuzema"

export default function Welcome(){
    return(
        <>
<h1 style={{marginBottom: "5px"}} >My profile dashboard</h1>
<h3 style={{color:"red", marginTop: "0" }}>Welcome back {username}!!</h3>
</>
    )
}