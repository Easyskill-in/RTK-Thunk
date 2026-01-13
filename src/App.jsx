import React, { useEffect } from 'react'
import { fetchProduct } from './Store/ProductSlice.js'
import { useDispatch, useSelector } from 'react-redux'

const App = () => {

  const state = useSelector(state => state.Product)
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProduct())
    console.log(state)
  }, [])

  if (state.loading) {
    return (<h1>Loading...</h1>)
  }
  if (state.error) {
    return (<h1>{state.error}</h1>)
  }

  return (
    <div>
      <h1>App</h1>
      <hr />
      {state.product.map((value, index) => (
        <div key={value.id}>
          <h1>{value.title}</h1>
        </div>
      ))}
    </div>
  )
}

export default App
