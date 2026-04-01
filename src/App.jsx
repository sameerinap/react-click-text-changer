import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/Header'
import UserInfo from './components/UserInfo'
import Footer from './components/Footer'

function App() {

   const texts = [
    "Hello World",
    "Welcome!",
    "You clicked me!",
    "Nice 👀",
    "Try again!"
  ];

  const [count, setCount] = useState(0)
  const [text, setText] = useState("A Button");

  const changeText = () => {
    const randomIndex = Math.floor(Math.random() * texts.length);
    setText(texts[randomIndex]);
  };

  return (
    <>
      <Header />
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started React</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
          <div >
      <button  className="counter" onClick={changeText}>
        {text}
      </button>
    </div>
      </section>
      <UserInfo />
      <Footer />
    </>
  )
}

export default App
