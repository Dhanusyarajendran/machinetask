import React from "react";
import '../../Components/Home/Box.css';

const Box = ({number, text}) =>{
    return(

  <div class="stat-card">
    <div class="stat-number">{number}</div>
    <div class="stat-label">{text}</div>
  </div>


    );
}

export default Box;


