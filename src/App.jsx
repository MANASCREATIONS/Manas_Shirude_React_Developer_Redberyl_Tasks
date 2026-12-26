import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import PageSlice from './PageSlice'
import Tickets from './Tickets'
import TicketsDisplay from './TicketsDisplay'

const rows = ['A','B','C','D','E'];

let tickets = [
  {id: 1,title: "Mumbai",status: true},
  {id: 1,title: "Manhatten",status: false},
  {id: 1,title: "Pune",status: true},
  {id: 1,title: "Singapore",status: false},
  {id: 1,title: "Dubai",status: false},
  {id: 1,title: "Europe",status: true},
  {id: 1,title: "USA",status: true},
  {id: 1,title: "Germany",status: true},
  {id: 1,title: "Japan",status: false},
  {id: 1,title: "",status: true},

];

function App() {
  const [count, setCount] = useState(100)


  return (
    <>
    <h1>MANAS SHIRUDE</h1>
    <h2>SET - 04</h2>
    <h3>TASK 1</h3>
    <ul>
      <li>
        {PageSlice(rows,0,2).items}
      </li>
      <li>
        {PageSlice(rows,0,2).page}
      </li>
      <li>
        {PageSlice(rows,0,2).totalPages}
      </li>
    </ul>
    <hr />
    <h3>TASK 2</h3>
    {Tickets(tickets)}
    <hr />
    <h3>TASK 3</h3>
    {/* <TicketsDisplay key={tickets} />
    {TicketsDisplay(tickets)} */}
    </>
  )
}

export default App
