/*import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>My first react application</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
*/
const Home = ()=>{
  return(
    <div>
      <p>welcome to home component</p>
      <h4>welcome to home compoent</h4>
    </div>
    
  )

}
const Contact =() =>{
  return(
    <div>
      <h4> welcome to contact component</h4>
    </div>
  )
}
const About= ()=>{
  return(
    <div>
      <h4>welcome to about component</h4>
    </div>
  )
  
}
const Hello=(props) =>{
  return (
    <div>
      <h4>name: {props.name}   age{props.age}</h4>
    </div>
  )
}
const Hello1=(props) =>{
  return (
    <div>
      <h4>name  : {props.name}  </h4>
    </div>
  )
}
const App=()  =>  {
  const now =new Date()
  const a=10
  const b=30
  console.log('console welcome')
  return(
    <div>
      
      <h1>Welcome to react application</h1>
      <p> {a} plus {b} = {a+b}</p>
      <p> Date: {now.toString()}</p>
      <Home />
      <Home />
      <About />
      <Contact />
      <Hello name='ganesh' age=':24'/>
      <Hello1 name='ravi'/>
    </div>
  )
}
export default  App
