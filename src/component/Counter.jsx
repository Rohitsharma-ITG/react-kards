import React from 'react'
import { useState,useEffect } from 'react';

function Counter() {
   
    const [count1 , setCount]= useState(0)
    const [count2 , setCount2]= useState(0)
    const [count3 , setCount3]= useState(0)
    const [count4 , setCount4]= useState(0)
    const [count5 , setCount5]= useState(0)
useEffect(() => {
      if (count1<=1499) {
        setTimeout(() => {
          setCount( count1 + 1);
        },2.5);  
}
else{
    clearTimeout()
}   
},[count1]);
   
useEffect(() => {
      if (count2<=899) {
        setTimeout(() => {
          setCount2( count2 + 1);
        },5);  
}
else{
    clearTimeout()
}
},[count2]);

useEffect(() => {
      if (count3<=199) {
        setTimeout(() => {
          setCount3(count3 + 1);
        }, 30);  
}
else{
    clearTimeout()
}   
},[count3]);
useEffect(() => {
      if (count4<=119) {
        setTimeout(() => {
          setCount4(count4 + 1);
        }, 45); 
}
else{
    clearTimeout()
}   
},[count4]);

useEffect(() => {
      if (count5<=7199) {
        setTimeout(() => {
          setCount5 (count5 + 1);
        }, 0.01);  
}
else{
    clearTimeout()
}   
},[count5]);

return (
    <>
     <div className="count-bg">
     <section className="counter_wrap">
            <div className="counter_inner">
               <div className="count">
               <div className='counter_icon'>
                <i class="fa-solid fa-pen-ruler"></i>
                </div>
                <h2>{count1}</h2>
                <p>Projects Completed</p>
               </div>
               <div className="count">
               <div className='counter_icon'>
               <i class="fa-solid fa-users"></i>
                </div>
                <h2>{count2}</h2>
                <p>Happy Clients</p>
               </div>
               <div className="count">
               <div className='counter_icon'>
               <i class="fa-solid fa-medal"></i>
                </div>
                <h2>{count3}</h2>
                <p>Awards Received</p>
               </div>
               <div className="count">
               <div className='counter_icon'>
               <i class="fa-regular fa-lightbulb"></i>
                </div>
                <h2>{count4}</h2>
                <p>Crazy Ideas</p>
               </div>
               <div className="count">
               <div className='counter_icon'>
               <i class="fa-solid fa-mug-hot"></i>
                </div>
                <h2>{count1}</h2>
                <p>Coffee Cups</p>
               </div>
               <div className="count">
               <div className='counter_icon'>
               <i class="fa-solid fa-clock"></i>
                </div>
                <h2>{count5}</h2>
                <p>Hours</p>
               </div>
            </div>
      </section>
     </div>
    </>
  )
}

export default Counter