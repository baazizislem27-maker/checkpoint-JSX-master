import React from 'react'
import product from '../product'

function Image() {
  return (
    <div className='image'>
      <img src={product.image} alt="iPhone 12" />
    </div>
  )
}

export default Image
