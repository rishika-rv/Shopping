import React from 'react'
import Column from './Column'

function Board({board,setBoard}) {
  return (
    <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
      <Column title="Wishlist" type="wishlist" items={board.wishlist} board={board}
      setBoard={setBoard}/>
      <Column title="cart" type="cart" items={board.cart} board={board}
      setBoard={setBoard}/>
      <Column title="purchased" type="purchased" items={board.purchased} board={board}
      setBoard={setBoard}/>
    </div>
  )
}

export default Board
