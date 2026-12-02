import React from "react";
import { useForm } from "react-hook-form";

const RHF = () => {
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({});



  const formSubmit = (data) =>
  {
    console.log(data);
    reset();
  }
  return (
    <div className="w-80 h-screen ">
      <h1>this rhf</h1>
      <form
        onSubmit={handleSubmit(formSubmit)}
        className="flex p-6 rounded-2xl bg-white flex-col gap-4 "
      >
        <input
          {...register("productName")}
          // ref={(e) =>(formRef.current.productName= e)}

          className="g-4 border rounded border-gray-400"
          type="text"
          placeholder="Product name"
        />

        <input
          {...register("price")}
          // ref={(e) =>(formRef.current.price = e)}

          className="g-4 border rounded border-gray-400"
          type="text"
          placeholder="price"
        />

       

        <input
          {...register("category")}
          

          className="g-4 border rounded border-gray-300"
          type="text"
          placeholder="category"
        />

        <input
          {...register("image")}
          // ref={(e) =>(formRef.current.image = e)}

          className="g-4 border rounded border-gray-300"
          type="text"
          placeholder="image"
        />

        <button className="bg-blue-500 text-white border rounded-2xl p-2 cursor-pointer ">
          create
        </button>
      </form>
    </div>
  );
};

export default RHF;
