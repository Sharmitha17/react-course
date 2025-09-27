import React,{useContext} from 'react';
import ChildB from "./ChildB";   
import useCounter from "./useCounter";

function ChildA(){
    return(
        <>
        <h1>{count}</h1>
        <button onClick={increment}>increment</button>
        <button onClick={decrement}>decrement</button>
        <button onClick={reset}>reset</button>
        <h1></h1>
        
        <ChildB/>
        </>
    )
}

export default ChildA;
