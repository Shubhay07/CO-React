import React from "react";
import { useState } from "react";

const Register = ({setToggle}) => {

    const [formData, setFromData] = useState({
        name: "Shubham",
        email: "maneshubh934@gmail.com",
        password: "shubham",
    });

    const [users, setUsers] = useState([]);
    console.log(users)

    const handelChange = (e) => {
        let{name,value} = e.target;
        // setFormDate({...formdata , [e.target.value]:e.target.value})
        // optimize more belove line---------->>>
  setFromData({...formData , [name]:value})
    };

    const handelSubmit = (e) => {
        e.preventDefault();
        setUsers([...users, formData]);
        setFromData({
            name:"",
            email:"",
            password:"",
        });
    };

  return (
    <div className="bg-white w-90 rounded-3xl ">
        {/* form pe onsubmit lagna hoto hai */}
      <form className="flex flex-col gap-4 m-10 " 
      onSubmit={handelSubmit}>
        <h1 className="flex justify-center">Register</h1>

        <input
        required
        name="name"
        onChange={handelChange}
        value={formData.name}
          className="p-2 border border-gray-400 rounded-2xl "
          type="text"
          placeholder="Name"
        />


        <input
        required
        name="email"
        onChange={handelChange}
        value={formData.email}
          className="p-2 border border-gray-400 rounded-2xl "
          type="email"
          placeholder="email"
        />

        <input
        required
        name="password"
        onChange={handelChange}
        value={formData.password}
          className="p-2 border border-gray-400 rounded-2xl"
        
        type="password" placeholder="password"
         />


        <button type="submit" className="bg-blue-700 text-white rounded-3xl p-2" >Register</button>
      </form>
      <p className="m-10">
        Already have an account? <span onClick={ () => setToggle(true)} className="text-blue-700 cursor-pointer">Register here</span>
      </p>
    </div>
  );
};

export default Register;
