import { hobbies } from "../data";

export default function Hobbies(){
    return(
        <>
        <h3>My hobbies are:</h3>
       { hobbies.map((h)=>
        <ul>
             <li>{h}</li>
        </ul>)}
        </>
    )
}