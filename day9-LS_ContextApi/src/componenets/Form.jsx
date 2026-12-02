import React, { use } from "react";
import { useForm } from "react-hook-form";

const Form = ({ setUsers, users, setToggale }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ mode: "onchange" ,
    // defaultValues: {
    //   name: "",
    //   email: "",
    //   phone: "",
    //   image: "",
    // }  
  });

  let formSubmit = (data) => {
    // console.log(data);
    // setUsers((prev) => [...prev, data]);
    let arr=[...users, data];
    setUsers(arr);
    localStorage.setItem("users", JSON.stringify(arr));
    setToggale((prev) => !prev);
    reset();
  };

  return (
    <div className="flex flex-col gap-4 justify-center items-center ">
      <h1>Create User</h1>
      <form
        onSubmit={handleSubmit(formSubmit)}
        className="flex flex-col gap-4 w-[50%] text-black border-black p-4"
      >
        <input
          {...register("name", { required: "Name is required" })}
          type="text"
          placeholder="Name"
          className="border border-black p-2 rounded-md w-full"
        />
        {errors.name && <p className="text-red-500">{errors.name.message}</p>}

        <input
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address",
            },
          })}
          type="email"
          placeholder="Email"
          className="border border-black p-2 rounded-md w-full"
        />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}

        <input
          {...register("phone", {
            required: "Phone is required",
            pattern: { value: /^\d{10}$/, message: "Invalid phone number" },
            minLength: { value: 10, message: "Minimum 10 digits" },
            maxLength: { value: 10, message: "Maximum 10 digits" },
          })}
          type="text"
          placeholder="Phone"
          className="border border-black p-2 rounded-md w-full"
        />
        {errors.phone && <p className="text-red-500">{errors.phone.message}</p>}

        <input
          {...register("image", {
            required: "Image URL is required",
            pattern: {
              value: /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i,
              message: "Invalid URL",
            },
          })}
          type="url"
          placeholder="Image"
          className="border border-black p-2 rounded-md w-full"
        />
        {errors.image && <p className="text-red-500">{errors.image.message}</p>}

        <div className="flex gap-4">
          <button 
          // onClick={() => setToggale((prev) => !prev)}
          type="submit" className="bg-black active:scale-95 transition-transform duration-100 text-white p-2 cursor-pointer rounded-xl">
            Submit
          </button>
          {/* <button type="button" onClick={onCancel} className="bg-gray-500 text-white p-2 rounded-xl">
            Cancel
          </button> */}
        </div>
      </form>
    </div>
  );
};

export default Form;
