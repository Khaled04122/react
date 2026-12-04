import { useState } from "react";

function Test() {
  const [number, setNumber] = useState(0);

  const style = {
    button: {
      backgroundColor: "red",
      margin: "10px",
      padding: "10px",
    },
    //this is js
  };
   const handleAdd =()=>{
      setNumber((c)=> c+1)
      };
      const handleMinus =()=>{
        setNumber((c)=> c-1)
      };
  
      const handleReset =()=>{
        setNumber(0)
      };

        const handleAdd10=()=>{
        setNumber((c)=> c+10)
      };

        const handleMinus10=()=>{
        setNumber((c)=> c-10)
      };

       const handleSet100 =()=>{
        setNumber(100)
      };
  return (
    //this is html
    <>
      <h1>this is text</h1>
      {/*to write js  */}
      <p>your number: {number}</p>
      <button
        style={style.button}
        onClick={handleAdd}
      >
        +
      </button>
      <button style={style.button }onClick={handleMinus}>
        -
      </button>
       
      <button style={style.button }onClick={handleReset}>
        reset
      </button>

       <button style={style.button }onClick={handleAdd10}>
        +10
      </button>

       <button style={style.button }onClick={handleMinus10}>
        -10
      </button>
       <button style={style.button }onClick={handleSet100}>
        set100
      </button>
    </>
  );
}

export default Test;