import './App.css'
import Home from './Components/Home'
import { createContext, useState } from 'react';

export const ColorContext = createContext('');

function App() {

  const [color, setColor] = useState('');

  return (
    <>
      <ColorContext.Provider value={ {color , setColor}}>
        <Home />
      </ColorContext.Provider>
    </>
  )
}

export default App;