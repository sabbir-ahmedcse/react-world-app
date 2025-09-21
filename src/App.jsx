import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { Suspense } from 'react'
import Countries from './components/countries/Countries'

function App() {
  const [count, setCount] = useState(0)

  const countriesPromise = fetch("https://openapi.programming-hero.com/api/all")
    .then(res=>res.json())
  return (
    <>
     

   <Suspense fallback={<p>Loading...</p>}>  
    <Countries countriesPromise={countriesPromise}></Countries>
    </Suspense>
    </>
  )
}

export default App
