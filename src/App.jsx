import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Sidebar from './components/sidebar/Sidebar'
import ChatScreen from './components/chatScreen/ChatScreen'
import Navbar from './components/navbar/Navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="body flex justify-start h-screen w-screen text-white bg-black/80">
    <div className="leftSide w-1/4">
    <Sidebar/>
    </div>
    <div className="rightSide w-3/4 hidden sm:inline">
      <Navbar/>
     <ChatScreen/>
    </div>
    </div>
    
    </>
  )
}

export default App
