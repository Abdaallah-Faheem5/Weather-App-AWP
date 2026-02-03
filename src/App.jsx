
import { useEffect, useState } from 'react'
import ax from 'axios'
import './App.css'

function App() {

  const [data, setdata] = useState({})
  const [location, setLocation] = useState("")
  const [load, setLoad] = useState(false)
  const SearchLocation = async (e) => {

    if (e.key == 'Enter') {
      setLoad(true)
      const result = await
        ax.get(`https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=3da0c84efa2dede93396e84c7359f8a1`)
      setdata(result.data)
      console.log(result.data)
      setLocation("")
      setLoad(false)
    }

  }
  return (

    <>

      <div className="app">
        <div className="search">
          <input type="text" placeholder='Enter Location'
            onChange={(e) => setLocation(e.target.value)}
            onKeyDown={SearchLocation}
            value={location} />
        </div>
        {load ? <p style={{textAlign: 'center'}}>loading...</p> :<p></p>}
        <div className="container">
          <div className="top">
            <div className="location">
              {data.name && <p>{data.name}</p>}
            </div>
            <div className="temp">
              {data.main && <h1>{data.main.temp.toFixed()} &deg;C</h1>}
            </div>
            <div className="description">
              {data.weather && <p>{data.weather[0].main}</p>}
            </div>
          </div>
          <div className="bottom">
            <div className="feels">
              {data.main && <p>{data.main.feels_like.toFixed()} &deg;C</p>}
              <p>Feels Like</p>
            </div>
            <div className="humidity">
              {data.main && <p>{data.main.humidity.toFixed()}%</p>}
              <p>Humidity</p>
            </div>
            <div className="wind">
              {data.wind && <p>{data.wind.speed.toFixed()}KPH</p>}
              <p>wind Speed</p>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default App
