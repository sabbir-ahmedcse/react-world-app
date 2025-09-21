
import React, { useState } from 'react'
import './Country.css'

export const Country = ({ country, handelVisitedCountry }) => {
 
const [visited, setVisited] = useState(false)

  const handelClick = ()=>{
    setVisited(visited? false:true)
    handelVisitedCountry(country)

    //  setVisited(!visited)
  }

  return (
    <div className={`country ${visited && 'country-visited'}`}>
      <img src={country.flags.flags.png} alt={country.flags.flags.png} />
      <h3>Name: {country.name.common}</h3>
      <p>Population: {country.population.population}</p>
    
      <p>Area: {country.area.area}   {country.area.area > 200000 ? "Big Country" : "Small Country"}</p>
      <button className='btn' onClick={handelClick}>{visited?"Visited" : "Not Visited"}</button>

    </div>
  )
}
