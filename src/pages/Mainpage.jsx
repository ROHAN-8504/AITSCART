import { useState,useEffect } from "react";
function Mainpage() {
   

 //create a state variables

const [id, setid] = useState('')
const [title, settitle] = useState('')
const [price, setprice] = useState('')
const [image, setimage] = useState('')
const [showform,setshowform]=useState(false)
const [isloggedin,setisloggedin]=useState(false)
const [message,setmessage]=useState(false)
const [dark,setdark]=useState(false)
//function which send this product details to the  backend

async function handlesubmit(e){
e.preventDefault()

//post request
///api=====>  http://localhost:3000/products


let response= await fetch('http://localhost:3000/products',{
    method:'POST',
    headers:{"Content-Type": "application/json"},
    body:JSON.stringify({
      id,
      title,
      price,
      image
    })
  })
let finalresponse=  await response.json()
 alert(finalresponse.msg)
}


//
useEffect(() => {
  document.body.className = dark
    ? 'bg-slate-900 text-white'
    : 'bg-white text-slate-900'
  }, [dark])


  return (
   <>
   <div className="p-4">
<div className="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-md flex items-center space-x-4">
<div className="shrink-0">
  <img className="h-12 w-12" src="/favicon.svg" alt="ChitChat Logo"/>
</div>
<div>
  <div className="text-xl font-medium text-black">ChitChat</div>
  <p className="text-slate-500">You have a new message!</p>
</div>
</div>

<div className="mt-6 p-6 max-w-sm mx-auto bg-white rounded-xl shadow-md">
<button onClick={()=>setdark(!dark)} className="px-4 py-2 font-semibold text-sm bg-cyan-500 text-white rounded-full shadow-sm" >{dark?"Light Mode":"Dark Mode"}</button>
<button onClick={()=>setshowform(!showform)} className="ml-4 px-4 py-2 font-semibold text-sm bg-cyan-500 text-white rounded-full shadow-sm"  >ADD A PRODUCT</button>
{showform &&(
  <form onSubmit={handlesubmit} className="mt-4">
   <input type="text" placeholder="id"   onChange={e=>setid(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400
    focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500
  "/>
   <input type="text" placeholder="title" onChange={e=>settitle(e.target.value)} className="mt-2 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400
    focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500
  "/>
   <input type="text" placeholder="price" onChange={e=>setprice(e.target.value)} className="mt-2 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400
    focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500
  "/>
   <input type="text" placeholder="image" onChange={e=>setimage(e.target.value)} className="mt-2 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400
    focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500
  "/>
   <button type="submit" className="mt-4 px-4 py-2 font-semibold text-sm bg-cyan-500 text-white rounded-full shadow-sm">Submit</button>
  </form>
)}
</div>
    <button onClick={() => setdark(!dark)} className="my-4 px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-md">
      {dark ? <a>lightmode</a> : <a>darkmode</a>}
    </button>
    <button onClick={() => setshowform(true)} className="my-4 px-4 py-2 bg-blue-500 text-white rounded-md">
      ADD A PRODUCT
    </button>
    {showform && (
      <form onSubmit={handlesubmit} className="flex flex-col gap-4 mt-4 p-4 border rounded-lg shadow-md">
        <input type="text" placeholder="id" onChange={e => setid(e.target.value)} className="p-2 border rounded-md" />
        <input type="text" placeholder="title" onChange={e => settitle(e.target.value)} className="p-2 border rounded-md" />
        <input type="text" placeholder="price" onChange={e => setprice(e.target.value)} className="p-2 border rounded-md" />
        <input type="text" placeholder="image" onChange={e => setimage(e.target.value)} className="p-2 border rounded-md" />
        <button type="submit" className="bg-green-500 text-white p-2 rounded-md">Submit</button>
      </form>
    )}
    <button onClick={() => setisloggedin(true)} className="my-4 px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-md">
      {isloggedin ? <a>submit</a> : <a>dont submit</a>}
    </button>
    <button onClick={() => setmessage(true)} className="my-4 px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-md">
      change status
    </button>
    {message ? <p>hi welcome back</p> : <p>register</p>}
  </div>


   </>



  )
}

export default Mainpage