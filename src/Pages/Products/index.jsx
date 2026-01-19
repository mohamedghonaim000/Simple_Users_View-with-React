import { useState } from "react"
import Card from "../../Components/Card"
import {users as usersFromArr} from "../../Utils/Data"
export default function Products() {

  const [users , setUsers]=useState(usersFromArr);
  
  function hadelOndelete(id){
      const newUsers=users.filter((user)=>user.id != id)
      setUsers(newUsers)
  }
  
  return (
    <>
       <div className="grid  md:grid-cols-3  gap-5 mt-5">
        {users.map((user)=>{return <Card user ={user} key={user.id} handelDelete = {hadelOndelete}/>})}
       </div>
    </>
  )
}
