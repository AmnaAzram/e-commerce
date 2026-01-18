import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import SingleViewPage from './pages/SingleViewPage'
import CartPage from './pages/CartPage'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { toast } from 'react-toastify'

const App = () => {
  const [cart, setCart] = useState(localStorage.getItem('cartData') ? JSON.parse(localStorage.getItem('cartData')) : [])

  // ✅ ADD TO CART
  const addToCart = ({ title, image, price, id }) => {
    const findExist = cart.find((cur) => cur.id === id)

    if (findExist) {
      const newData = cart.map((cur) =>
        cur.id === id
          ? { ...cur, qty: cur.qty + 1 }
          : cur
      )
      setCart(newData)
      JSON.stringify(localStorage.setItem('cartData', newData))
      toast.success('Product quantity increased')
      return
    }

    const newData = [
      ...cart,
      {
        title,
        image,
        price,
        id,
        qty: 1
      }
    ]

    setCart(newData)
    localStorage.setItem('cartData', JSON.stringify(newData))
    toast.success('Product added to cart')
  }

  // ✅ REMOVE FROM CART
  const removeFromCart = (id) => {
    const newData = cart.filter((cur) => cur.id !== id)
    setCart(newData)
    localStorage.setItem('cartData', JSON.stringify(newData))
    toast.success('Product removed from cart')
  }

  // ✅ INCREMENT QTY
  const incrementQty = (id) => {
    const newData = cart.map((cur) =>
      cur.id === id
        ? { ...cur, qty: cur.qty + 1 }
        : cur
    )
    setCart(newData)
    localStorage.setItem('cartData', JSON.stringify(newData))
    toast.success('Quantity increased')
  }

  // ✅ DECREMENT QTY
  const decrementQty = (id) => {
    const findExist = cart.find((cur) => cur.id === id)
    if (!findExist) return

    if (findExist.qty === 1) {
      const newData = cart.filter((cur) => cur.id !== id)
      setCart(newData)
      localStorage.setItem('cartData', JSON.stringify(newData))
      toast.success('Product removed from cart')
      return
    }

    const newData = cart.map((cur) =>
      cur.id === id
        ? { ...cur, qty: cur.qty - 1 }
        : cur
    )

    setCart(newData)
    localStorage.setItem('cartData', JSON.stringify(newData)) 
    toast.success('Quantity decreased')
  }

  return (
    <Router>
      <Navbar cart={cart} />

      <Routes>
        <Route path='/' element={<Home addCart={addToCart} />} />

        <Route
          path='/product/:id'
          element={<SingleViewPage addCart={addToCart} />}
        />

        <Route
          path='/cart'
          element={
            <CartPage
              cart={cart}
              incrementQty={incrementQty}
              decrementQty={decrementQty}
              removeFromCart={removeFromCart}
            />
          }
        />
      </Routes>
    </Router>
  )
}

export default App
