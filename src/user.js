import React from 'react'
import { useParams } from 'react-router-dom'


const User =()=>{

    const {id} =useParams();
return(
    <>
    {id == 16 && 
    <div><img src = "https://rukminim2.flixcart.com/image/416/416/xif0q/mobile/o/h/m/-original-imah4jywmcz5ysz3.jpeg?q=70&crop=false"/>
    <h1>Iphone 16 pro</h1></div>
}
{id == 17 &&
<div><img src = "https://rukminim2.flixcart.com/image/416/416/xif0q/mobile/f/r/h/-original-imahft6chdhxfwhj.jpeg?q=70&crop=false"/>
    <h1>Iphone 17 pro</h1></div>
    }

    
    </>
)
}

export default User;
