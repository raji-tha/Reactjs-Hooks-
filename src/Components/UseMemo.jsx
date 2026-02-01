import React, { useMemo, useState } from 'react'

function UseMemo(){
    const[count, setCount] = useState(0);
    const[other,setother] = useState(0);
    const expensiveValue= useMemo(()=>{
        console.log(`calculating....`)
        return count*2;
    },[count]);
    return (
    <div>
      <h2>UseMemo Example</h2>
      <p>count: {count}</p>
      <p>other:{other}</p>
      <p>Expensive Value(count 2): {expensiveValue}</p>
      <button onClick={()=> setCount(count + 1)}>increment Count</button>
      <button onClick={()=> setCount(count + 1)}>Change other State</button>
    </div>
  )
}

export default UseMemo