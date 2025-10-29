import { username , email , age } from "../data"

export default function Information(){
    return(
      <div style={{ lineHeight: "1" }}>
  <p style={{ margin: "2px 0" }}>Name: {username}</p>
  <p style={{ margin: "2px 0" }}>Email: {email}</p>
  <p style={{ margin: "2px 0" }}>Age: {age}</p>
</div>

    )
}