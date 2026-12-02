import React from "react";
import Navbar from "./componenets/Navbar";
import UserCard from "./componenets/UserCard";
import Form from "./componenets/Form";

import { useState } from "react";

const App = () => {
// let obj = {
//   name: "John",
//   age: 30,
//   city: "New York",
// }

// localStorage.setItem("user", JSON.stringify(obj));

//  let lsd =localStorage.getItem("user");
// console.log(JSON.parse(lsd));

  const [toggale, setToggale] = useState(true);
  const [users, setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem("users")) || [];
  });
  console.log(users);
  const deletUser =(id)=>{
    let filterUser =users.filter((val,index)=>{
      return index !== id;
    })
    setUsers(filterUser);
    localStorage.setItem("users", JSON.stringify(filterUser));
  }

  return (
    <div className="p-3 h-screen flex flex-col bg-gray-700 text-white gap-4">
      <Navbar setToggale={setToggale} />

      {toggale ? (
        <div className="flex gap-10">
          {users.map((elem, index) => {
            return <UserCard user={elem} ind={index} setToggale={setToggale} deleteUser={deletUser} key={index} />;
          })}
        </div>
      ) : (
        <div>
          <Form setUsers={setUsers} deleteUser={deletUser} users={users} setUsers={setUsers}  setToggale={setToggale} />
        </div>
      )}
    </div>
  );
};

export default App;
