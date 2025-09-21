import React, { use, useState } from 'react'
import { Country } from '../Country/Country'
import './Countries.css'

function Countries({ countriesPromise }) {

  const [visitedCountry, setVisitedCountry] = useState([])

  const handelVisitedCountry = (country) => {
    const totalVisitedCountry = [...visitedCountry, country]
    setVisitedCountry(totalVisitedCountry)

    console.log("this is a click",country)
  }

  const countriesData = use(countriesPromise)
  const countries = countriesData.countries


  return (
    <div>
      
      <h3>In a Countries: {countries.length}</h3>
        <h3>Total Country Visited:{visitedCountry.length}</h3>
    <ol>
      {visitedCountry.map(country =>  <li key={country.cca3.cca3}>{country.name.common} </li>)}
    </ol>

      <div className='countries'>
        {countries.map(country => <Country
          key={country.ccn3.ccn3}
          country={country}
          handelVisitedCountry={handelVisitedCountry}
        ></Country>)}
      </div>

    </div>

  )
}

export default Countries;