import React, {
  useState, 
  useEffect, 
  useRef, 
  useReducer, 
  useMemo, 
  useCallback, 
  createContext, 
  useContext
} from "react";
import {Card, CardContent} from "@/components/ui/card";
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
      <Button onClick={onAction} className="mt-2 w-full">
        Trigger userCallback
      </Button>
    );
}

function Dashboard(){
  const theme = useContext(ThemeContext);
  const [name, setName] = useState("");
  const inputRef = useRef(null);
  const [state, dispatch] = useReducer(reducer, {count: 0});

  useEffect(() => {
    document.title = `Welcome ${name || "Guest"}`;
  }, [name]);

  const nameLength = useMemo(() => {
    return name.length;
  }, [name]);

  const score = useMemo(() => {
    console.log("Calculating productivity score...");
  }, [state.count]);

  const handleAction = useCallback(() => {
    alert("useCallback triggered!");
  }, []);

  const showAlert = useCallback(() => {
    alert("Keep going! You're doing great!")
  }, []);

  return (
    <div 
      className={`min-h-screen p-8 ${
        theme === "dark"
          ? "bg-slate-900 text-white"
          : "bg-gradient-to-br from-blue-100 to-purple-100 text-slate-900"
      }`}
    >
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="max-w-xl mx-auto shadow-2xl rounded-2xl">
          <CardContent className="p-6 space-y-6">
            <h1 className="text-3xl font-bold text-center">
              Productivity Dashboard
            </h1>
            
            <div>
              <h2 className="font-semibold">Greeting</h2>
              <Input
                ref={inputRef}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
              />
              <p className="mt-2">
                Hello <strong>{name || "Guest"}</strong>
              </p>
              <p>Name Length: {nameLength}</p>
            </div>
            
            <Button onClick={() => inputRef.current.focus()} className="w-full">
              Focus Input
            </Button>
            <div>
              <h2 className="font-semibold">Task Counter</h2>
              <div className="flex items-center gap-4 mt-2">
                <Button onClick={() => dispatch({type: "decrement"})}>-</Button>
                <span className="text-xl font-bold">{state.count}</span>
                <Button onClick={() => dispatch({type: "increment"})}>+</Button>
              </div>
            </div>
            <div>
              <h2 className="font-semibold">Productivity Score</h2>
              <p>{score}</p>
            </div>
            <Child onAction={handleAction} />
            <Button onClick={showAlert} className="w-full">
              Motivate Me
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

export default function App(){
  return()
  }
function greet(name) {
  return "Hello " + name;
}

function greet(name: string): string {
  return "Hello " + name;
}

