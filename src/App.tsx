import { useEffect, useEffectEvent, useState } from 'react'
import { BrowserRouter,  Route, Routes } from "react-router-dom"


import './App.css'

import HomePage from './pages/HomePage'
import ProjectsPage from './pages/ProjectsPage'
import JobPage from './pages/JobPage'
import SchoolPage from './pages/SchoolPage'
import Header from './components/Header'
import type { Theme, ThemePreference } from './types/Theme'
import Footer from './components/Footer'



const getAutoTheme = (): Theme => {
    const hour = new Date().getHours()
    return hour >= 7 && hour < 19 ? "light" : "dark" 
  }

function App() {
  
  // const [theme, setTheme] = useState<Theme>(() => {
  //   const savedTheme = localStorage.getItem("theme")

  //   return savedTheme === "dark" ? "dark" : "light"
  // })
  
 
  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light"
    )
  }

  const changeThemePreference = (preference: ThemePreference) => {
    setThemePreference(preference)
  }

  
  const [theme, setTheme] = useState<Theme>(getAutoTheme)
  const [themePreference, setThemePreference] = useState<ThemePreference>(() => {
    const savedPreference = localStorage.getItem("themePreference")
    if (savedPreference === "light" || savedPreference === "dark") {
      return savedPreference
    }

    return "auto"
  })

  useEffect(() => {
    localStorage.setItem("themePreference", themePreference)
	}, [themePreference])


  useEffect(() => {
    if(themePreference ==="auto") {
      setTheme(getAutoTheme())

      const interval = setInterval(() => {
        setTheme(getAutoTheme())
      }, 60000)

      return () => clearInterval(interval)
    } else {
      setTheme(themePreference)
    }


    
  }, [themePreference])

  return (
    <>
  	<BrowserRouter>
    <div data-theme={theme} data-bs-theme={theme} className="app">
    <Header themePreference={themePreference} changeThemePreference={changeThemePreference} />
	<Routes>
      <Route path="/" element={<HomePage />}></Route>
       <Route path="/experience" element={<JobPage />}></Route>
        <Route path="/projects" element={<ProjectsPage />}></Route>
        <Route path="/education" element={<SchoolPage />}></Route>

        
      </Routes>
      <Footer/>
      </div>
	</BrowserRouter>

    
   
    </>
  )
}

export default App
