import { useState } from 'react'
import './App.css'
import SearchBar from './components/SearchBar'
import Board from './components/Board'

function App() {
  const [board, setBoard] = useState({
    wishlist: [],
    cart: [],
    purchased: [],
  })

  return (
    <>
       <h2>Shopping Board</h2>
       <p>Search, track, and manage your shopping list</p>

       <SearchBar board={board} setBoard={setBoard}/>

       <Board board={board} setBoard={setBoard} />
    </>
  )
}

export default App
