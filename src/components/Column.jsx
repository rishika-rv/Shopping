import React from 'react'
import ProductCard from './ProductCard'

function Column({title,type,items,board,setBoard}) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', width: '250px', minHeight: '250px' }}>
      <h2>{title} ({items.length})</h2>
      {items.length===0?(
        <p>no item</p>
      ): items.map((item) => (
        <ProductCard
          key={item}
          product={item}
          column={type}
          board={board}
          setBoard={setBoard}
        />
      ))}
    </div>
  )
}

export default Column
