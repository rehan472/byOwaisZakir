import { useForm } from "react-hook-form"
import React from "react"

// function registerform(){



// function loginform(loginform){

// }


   

//     return(
//         <div>
//            <form action="" onSubmit={handleSubmit(handleLoginform)}>
//             <div>
//                 <span >
//                     <label >username</label><br />
//                     <input type="text" placeholder="enter your username" className="border rounded-lg " 
//                     {...register("username" , {required: "Password is "}) }
//                     /><br />
                    
//                 </span>
//                 <span>
//                     <label >Email</label><br />
//                     <input type="email" placeholder="enter your Email" className="border rounded-lg"  /><br />
//                 </span>
//                 <span>
//                     <label >Password</label><br />
//                     <input type="Password" placeholder="enter your Password" className="border rounded-lg"  />
//                 </span>
//                 <div>
//                     <button type="submit" className="border-2 rounded-lg ">Submit</button>
//                 </div>
//             </div>
//            </form>
//         </div>

//     )
// }

// export default registerform


// function Register() {
//   const {

//     register,
//     handleSubmit,
//     watch,
//     formState: { errors },
//   } = useForm();
 
//   function registerform(data){
//     console.log(data)

//   }

  
//   return (
//     <div>
//         <h1 className="text-lg">Register Form</h1>
//         <form action="" onSubmit={handleSubmit(registerform)}>
//       <span>
//         <label>Enter Name:</label>
//         <input
//           type="text"
//           {...register("name", { required: "Name is required", minLength:{
//             value:10, 
//             message: "atleast 10 character"
//           } })}/>
//         {errors.name && <span className="text-red-500">{errors.name.message}</span>}

//       </span>
//       <br />
//       <br />
//       <span>
//         <label>Enter gmail:</label>
//         <input
//           type="text"
//           {...register("email", { required: "em@il is required" })}
//         />
//       {errors.email && <span>{errors.email.message}</span>}

//       </span>
//       <br />
//       <br />

//       <span>
//         <label>Password:</label>
//         <input
//           type="text"
//           {...register("password", { required: " Password is required", 
//             // pattern:{
//             //     value: ,
//             //     message:""
//             // }
//           })}
//         />
//         {errors.password && <span>{errors.password.message}</span>}
//       </span>
//       <br />
//       <br />

//       <button type="Submit">Submit</button>
//       </form>
//     </div>

//   );
// }

// function StudentForm(){
//    const {
//     register,
//     handleSubmit,
//     watch,
//     formState: { errors },
//   } = useForm()
//  function registerform(data) {
  
//  }
//   return(
//     <div><br />
//     <form onSubmit={handleSubmit(registerform)}>

//       <h1>Login Form</h1><br />
//       <div>
//         <label value="">Enter Your Name</label>
//         <input type="text" placeholder="User Name" className=""
//          {...register("name"), { required: "Name is Required"}}  /><br /><br />
      
//         {errors.name && <span>{errors.name.message}</span>}

//         <label value="">Enter Your Email</label><br /><br />
//         <input type="email"  placeholder="Your Email" className=""
//          {...register("email"), { required: "Email is Required"}} /><br /><br />
       
//         {errors.email && <span>{errors.email.message}</span>}
//         <label>Enter Your Password</label><br /><br /> 
//         <input type="password" placeholder="Your Password" className=""
//         {...register("password"), { required: "Password is Required"}}  />
        
//        {errors.password && <span>{errors.password.message}</span>}
//         <div><br />
//           <button className=" "  type="Submit">Submit</button>
//         </div>
//       </div>
//     </form>
//     </div>
//   )
// }



export default StudentForm;
