import React from "react";

export default function Card({user , handelDelete}) {
  return (
    <>
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img
            src={user.image}
            alt="user"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{user.firstName} {user.lastName}</h2>
          <p>
            A card component has a figure, a body part, and inside body there
            are title and actions parts
          </p>
          <div className="card-actions justify-center">
            <button className="btn bg-red-400" onClick={()=>{handelDelete(user.id)}}>Delete</button>
          </div>
        </div>
      </div>
    </>
  );
}
