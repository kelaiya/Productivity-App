import React, {useState, useEffect, useRef, useReducer, useMemo, useCallback, createContext, useContext} from "react";
import {Card, CardContent} from "@/components/ui/button";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {motion} from "framer-motion";

const ThemeContext = createContext();

function reducer(state, action){
    switch(action.type){
      case "increment":
        return {count: state.count + 1};
      case "decrement":
        return {count: state.count - 1};
      default:
        return state; 
    }
}

function Child({onAction}){
    return(
      <Button onClick={onAction} className="mt-2 w-full">Trigger userCallback</Button>
    );
}

export default function App(){
  const [name, setName] = useState("");
  
  useEffect(() => {
    document.title = `Welcome ${name || "Guest"}`;
  }, [name])

  const nameLength = useMemo(() => name.length, [name]);

  const handleAction = useCallback(() => {
    alert("userCallback triggered!", []);
  });

  const inputRef = useRef(null);
  const [state, dispatch] = useReducer(reducer, {count: 0})
  const theme = useContext(ThemeContext);

  const score = useMemo(() => {
    console.log("Calculating...");
    return state.count * 100;
  }, [state.count]);

  const showAlert = useCallback(() => {
    alert("Keep going!");
  }, []);

  return (
    <div>
      <h1>Productivity Dashboard</h1>
      <h1>Hello {name || "Guest"}</h1>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" />
      <input ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>
        Focus Input
      </button>
      <button onClick={() => dispatch({type: "decrement"})}>-</button>
      <span>{state.count}</span>
      <button onClick={() => dispatch({type: "increment"})}>+</button>
      <p>Productivity Score: {score}</p>
      <button onClick={showAlert}>Motivate Me</button>
      <ThemeContext.Provider value="dark">
        <Dashboard />
      </ThemeContext.Provider>
    </div>
  )
}
