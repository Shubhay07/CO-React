import React from "react";

const Login = ({setToggle}) => {
  return (
    <div className="bg-white w-90 rounded-3xl ">
      <form className="flex flex-col gap-4 m-10 ">
        <h1 className="flex justify-center">Login</h1>
        <input
          className="p-2 border border-gray-400 rounded-2xl "
          type="email"
          placeholder="email"
        />
        <input
          className="p-2 border border-gray-400 rounded-2xl"
        
        type="password" placeholder="password" />
        <button className="bg-blue-700 text-white rounded-3xl p-2" >Login</button>
      </form>
      <p className="m-10">
        Didn't have an account? <span onClick={() => setToggle(false)} className="text-blue-700 cursor-pointer">Register here</span>
      </p>
    </div>
  );
};

export default Login;
