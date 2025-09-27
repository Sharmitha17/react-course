import React from 'react';
import {useState} from 'react';
function Day5_2(){
const[count,setcount]=useState(0);

function clickable(){
setcount(count+1);
}
function unclickable(){
    setcount(count-1);
}
return(
    <div>
        <h1>{count}</h1>
        <button onClick={clickable}>Click Here!</button>
        <button onClick={unclickable}>Click Here!</button>
    </div>
);
}
export default Day5_2;