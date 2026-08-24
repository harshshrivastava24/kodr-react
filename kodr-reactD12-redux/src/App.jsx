import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrementCount, incrementCount } from './reducer/counterReducer'

const App = () => {
  const {count} = useSelector((store) => store.counter)

  let dispatch = useDispatch()

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=> dispatch(incrementCount())}>Increment</button>
      <button onClick={()=> dispatch(decrementCount())}>Decrement</button>
    </div>
  )
}

export default App