import { useState } from "react";
import "./App.css";
import Child from "./Child";

const App =() => {
  const [count,setCount] = useState(0);
  
  return (
   <Child count={count} counter={setCount}/>
  )
};
export default App;