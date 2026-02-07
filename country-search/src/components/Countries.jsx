import React from 'react'

function Countries({countries}) {
  return (
    <div className='country-container'>
        {
            countries.map((country) => (
                <div key={country.common} className='countryCard'>
                    <img src={country.png} alt={country.common} />  
                    <div className='country-name'>{country.common}</div>     
                </div>
            ))
        }
    </div>
  )
}

export default Countries