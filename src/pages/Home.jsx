import React, { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  let [input, setInput] = useState("")

  let navigate = useNavigate()
  function handleJoin() {
    navigate("room/" + input)
  }

  return (
    <div className='w-full h-[100vh] flex justify-center items-center flex-col gap-7 overflow-visible text-center'>
      <h1 className='custom-color text-6xl p-3 font-bold'>Video Calling Website</h1>
      <div className='h-[18vh] flex justify-start items-center flex-col gap-4 font-bold'>
        <input onKeyDown={(e) => { if (e.key === "Enter") { handleJoin() } }} onChange={(e) => { setInput(e.target.value) }} value={input} type="text" placeholder='Enter Room Id' className='bg-white px-6 py-2.5 w-sm rounded-3xl text-lg' />
        <button onClick={handleJoin} className='bg-white px-6 py-2.5 font-bold rounded-3xl hover:bg-cyan-300 transition-all duration-400 ease-in hover:animate-bounce'>Join Now</button>
      </div>
      <h1 className='white'></h1>
    </div>
  )
}

export default Home
