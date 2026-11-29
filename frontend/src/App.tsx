import { useEffect, useState } from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import NavBar from "./components/NavBar"
import SearchBar from "./components/SearchBar"
import CountrySelectorPage from "./components/pages/CountrySelectorPage"
import GiftServices from "./components/pages/GiftServices"
import WelcomeBanner from "./components/pages/WelcomeBanner"
import AtTopList from "./components/pages/AtTopList"
import { AppProvider } from "./components/context/Context"
import MoreThings from "./components/pages/MoreThings"
import WeLookTogether from "./components/pages/WeLookTogether"
import LookGoodToGether from "./components/pages/LookGoodToGether"
import Footer from "./components/pages/Footer"

const HomePage = () => {
  const [mainScrollTop, setMainScrollTop] = useState(0)
  const [menuScrollTop, setMenuScrollTop] = useState(0)
  const isBrandNavHidden = mainScrollTop > 8 || menuScrollTop > 8

  useEffect(() => {
    const handleScroll = () => setMainScrollTop(window.scrollY)
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="relative min-h-screen">
      <div
        aria-hidden={isBrandNavHidden}
        className={`overflow-hidden transition-[max-height,opacity] duration-300 ${
          isBrandNavHidden ? "max-h-0 opacity-0" : "max-h-11 opacity-100"
        }`}
      >
        <NavBar />
      </div>
      <div
        className={`overflow-hidden transition-[height] duration-300 ${
          isBrandNavHidden ? "mt-0" : "h-10"
        }`}
      />
      <SearchBar
        isBrandNavHidden={isBrandNavHidden}
        onMenuScroll={setMenuScrollTop}
      />
      <WelcomeBanner />
      <AtTopList />
      <GiftServices />
      <MoreThings />
      <div className="mt-10" />
      <WeLookTogether />
      <LookGoodToGether />
      <div className="mt-10" />
      <Footer />
    </div>
  )
}

const App = () => (
  <AppProvider>
    <BrowserRouter>
      <Routes>
        <Route element={<HomePage />} path="/" />
        <Route element={<CountrySelectorPage />} path="/country-selector" />
        <Route element={<Navigate replace to="/" />} path="*" />
      </Routes>
    </BrowserRouter>
  </AppProvider>
)

export default App
