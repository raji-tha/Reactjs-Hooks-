import React from 'react'
import Navbar from './components/Navbar'
import ReducerFun from './Components/ReducerFun'
import UseCallBack from './Components/UseCallback'
import UseMemo from './Components/UseMemo'
// import UseCounter from './Components/UseCounter'
import CounterComponent from './Components/CounterComponent'


const App = () => {
  return (
    <div>
      {/* <Navbar/> */}
      <ReducerFun/>
      <UseCallBack/>
      <UseMemo/>
      {/* <UseCounter/> */}
      <CounterComponent/>
    </div>
  )
}

export default App