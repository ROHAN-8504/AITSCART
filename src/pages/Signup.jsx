
import { useState } from 'react'
function Signup() {
    const [username, setusername] = useState('')
    const [password, setpassword] = useState('')
    const [email, setemail] = useState('')
    const [role, setrole] = useState('')

  //function which sends my form data to the backend
 
  async function handlesub(e){
    e.preventDefault() //this will stop reloading the page
    //post request with user details as a paylod
   ///api----->   http://localhost:3000/signup
    let response=await fetch('https://aitsbackend-w6or.onrender.com/signup',{
        method:'POST',
        headers:{"Content-Type": "application/json"},
        body:JSON.stringify({username,password,email,role})
    })

    let finalresponse=await response.json()

     alert(finalresponse.msg)

  }

  return (
    <>
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
<div className="max-w-md w-full space-y-8">
  <div>
    <img className="mx-auto h-12 w-auto" src="/favicon.svg" alt="Workflow"/>
    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
      Create your account
    </h2>
  </div>
  <form onSubmit={handlesub} className="mt-8 space-y-6">
    <div className="rounded-md shadow-sm -space-y-px">
      <div>
        <label htmlFor="username" className="sr-only">Username</label>
        <input id="username" name="username" type="text" required className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" placeholder="Username" onChange={e=>setusername(e.target.value)}/>
      </div>
      <div>
        <label htmlFor="email-address" className="sr-only">Email address</label>
        <input id="email-address" name="email" type="email" autoComplete="email" required className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" placeholder="Email address" onChange={e=>setemail(e.target.value)}/>
      </div>
      <div>
        <label htmlFor="password" className="sr-only">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" placeholder="Password" onChange={e=>setpassword(e.target.value)}/>
      </div>
      <div>
        <label htmlFor="role" className="sr-only">Role</label>
        <input id="role" name="role" type="text" required className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" placeholder="Role" onChange={e=>setrole(e.target.value)}/>
      </div>
    </div>

    <div>
      <button type="submit" className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
        Sign up
      </button>
    </div>
  </form>
</div>
</div>
    </>
  )
}

export default Signup