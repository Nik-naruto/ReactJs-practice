import React from 'react'
import Card from "./components/Card"

const App = () => {
  return (
    <div className="parent">
      <Card user= "Nitesh Kumar" img ="https://images.unsplash.com/photo-1756206872785-530eca212ee2?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D "/>
      <Card user="Aman Kumar" img = "https://images.unsplash.com/photo-1770723963417-f661f0396c7e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
      <Card user="Pankaj Kumar" img = "https://images.unsplash.com/photo-1768475965443-800a23634f0c?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
      
    </div>
  )
}

export default App