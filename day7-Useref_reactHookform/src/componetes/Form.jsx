import React from "react";

import { useRef } from "react";




const Form = () => {


const formRef = useRef(null);
console.log(formRef);


const handelsubmit = (e) => {
    e.preventDefault();
    // console.log(formRef);
    if (!formRef.current) return;
    console.log(formRef.current.productName?.value);
    console.log(formRef.current.price?.value);
    console.log(formRef.current.image?.value);
    console.log(formRef.current.category?.value);
 
};




  return (
    <div className="w-80 h-screen ">
      <form
      ref={formRef}
      onSubmit={handelsubmit} className="flex p-6 rounded-2xl bg-white flex-col gap-4 ">

        <input
          className="g-4 border rounded border-gray-400"
          type="text"
          placeholder="Product name"
          name="productName"
        />


        <input
          className="g-4 border rounded border-gray-400"
          type="text"
          placeholder="price"
          name="price"
        />

        <span>select the category :</span>


        <select 
        className="g-4 border rounded bg-white  border-gray-400">
          <option value="MENS">mens</option>
          <option value="WOMENS">womens</option>
          <option value="kids">kids</option>
        </select>



        <input
          className="g-4 border rounded border-gray-300"
          type="text"
          placeholder="image"
          name="image"
        />


        <button 
        type="submit"
        className="bg-blue-500 text-white border rounded-2xl p-2 cursor-pointer ">
          create
        </button>


      </form>

    </div>
  );
};

export default Form;
