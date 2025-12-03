import StartGame from './components/StartGame';
import { GameStarted } from './components/GameStarted';
import {useState} from 'react';
import './App.css';
import './index.css';

function App(){
  const [isGameStarted,setIsGameStarted]=useState(false);
  const toggle=()=>{
    setIsGameStarted((prev)=>(!prev));
  }
  return(
    <>
      {isGameStarted?<GameStarted />:<StartGame toggle={toggle}/>}
    </>
  );
}

export default App;

