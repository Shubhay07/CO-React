import React from "react";

const UserCard = ({ user, setToggale, deleteUser, ind }) => {
  return (
    <div className=" p-4 border border-black   rounded">
      <div className="h-60 w-60">
        <img
          className="object-fit w-full h-full rounded-2xl"
          src={user.image}
          alt=""
        />
      </div>

      <div className="flex flex-col gap-1 p-2">
        <h1>{user.name}</h1>
        <p>{user.email}</p>
        <p>{user.phone}</p>
      </div>

      <div className="flex gap-2 p-2">
        <button 
        onClick={() => setToggale((prev) => !prev)}
        className=" bg-blue-600 text-white px-4 py-2 rounded-md active:scale-95 transition-transform duration-100 bg-blue-500 text-white p-2 rounded-md cursor-pointer">
          Update
        </button>
        <button
          onClick={() => deleteUser(ind)}
          className="bg-red-600 text-white px-4 py-2 rounded-md active:scale-95 transition-transform duration-100 cursor-pointer"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default UserCard;
