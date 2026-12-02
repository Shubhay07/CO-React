import React from "react";
import Navbar from "./componenets/Navbar";
import UserCard from "./componenets/UserCard";
import Form from "./componenets/Form";

import { useState } from "react";

const App = () => {
  const [toggale, setToggale] = useState(false);
  const [users, setUsers] = useState([]);


  return (
    <div className="p-3 h-screen flex flex-col bg-gray-700 text-white gap-4">
      <Navbar setToggale={setToggale} />
      

      {toggale ? (
        <div className="flex gap-10">
      {
        users.map((elem ,index) =>{
          return <UserCard user={elem} setToggale={setToggale} key={index} />
        })
      }
        </div>
      ) : (
        <div>
          <Form setUsers={setUsers} users={users} setToggale={setToggale} />
        </div>
      )}
    </div>
  );
};

export default App;
