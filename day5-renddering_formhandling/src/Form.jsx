



// This is a brute force aproch this is not a good practice sappose you have thousnabde of inpute handling(form) then you dont have much time and good practice to eritre a code like this 
// import React from 'react'
// import { useState } from 'react'

// const Form = () => {

//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");
//     const [pass, setPass] = useState("");


//   return (
//     <div className='px-40 py-56 flex gap-3 flex-col' >
//         <input  
//         onChange={(e) => setName(e.target.value)}

//         className='border-4' type="text" placeholder='Name' />

//         <input  
//         onChange={(e) => setEmail(e.target.value)}

//         className='border-4' type="email" placeholder='Email' />

//         <input  
//         onChange={(e) => setPass(e.target.value)}

//         className='border-4' type="passwoerd" placeholder='pass' />
         
//       <h1> this is name - {name}</h1>
//       <h1> this is email - {email}</h1>
//       <h1> this is pass - {pass}</h1>

//     </div>
//   )
// }

// export default Form

// ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------



// Better forceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee

// import React from 'react'
// import { useState } from 'react'

// const Form = () => {
//     const[formData , setFormData] = useState({

//        name:"",
//        email:"",
//        password:""
//     });

//   console.log(formData)


//   return ( 
//     < div className='flex flex-col gap-5 w-60 mt-10 ml-10'>
//         <input onChange={(e) => setFormData({...formData , name: e.target.value })} className='border-4' type="text" placeholder='name' />


//         <input onChange={(e) => setFormData({...formData , email: e.target.value })} className='border-4' type="email" placeholder='Email' />


//         <input onChange={(e) => setFormData({...formData , password: e.target.value })} className='border-4' type="password" placeholder='password' />

    
//     </div>
//   )
// }

// export default Form

// -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 

// optimizeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee
import React from 'react'
 import { useState } from 'react';

 
 const Form = () => {
    const [formData, setFormData] = useState({});

    const handelChange = (e) => {

        setFormData({...formData , [e.target.name]: e.target.value })
    }
 console.log(formData)


   return (
         < div className='flex flex-col gap-5 w-60 mt-10 ml-10'>
       <input name='name' onChange={handelChange} className='border-4' type="text" placeholder='name' />

         <input name='email' onChange={handelChange} className='border-4' type="email" placeholder='Email' />

         <input name='password' onChange={handelChange} className='border-4' type="password" placeholder='password' />

    
    </div>
   )
 }
 
 export default Form
 