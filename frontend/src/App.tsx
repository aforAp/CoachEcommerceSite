import { useEffect, useState } from "react"
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom"
import NavBar from "./components/NavBar"
import SearchBar from "./components/SearchBar"
import CountrySelectorPage from "./components/pages/CountrySelectorPage"
import { AppProvider } from "./components/context/Context"
import Footer from "./components/pages/Footer"
import SuperFooter from "./components/pages/SuperFooter"
import WomenPage from "./components/productPages/WomenPage"
import HomePages from "./components/pages/HomePage"
const HomePage = () => {
  const { pathname } = useLocation()
  const [mainScrollTop, setMainScrollTop] = useState(0)
  const [menuScrollTop, setMenuScrollTop] = useState(0)
  const isBrandNavHidden = mainScrollTop > 8 || menuScrollTop > 8
  const hasCatalogFooter = pathname.startsWith("/shop/women")

  useEffect(() => {
    const handleScroll = () => setMainScrollTop(window.scrollY)
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="relative flex min-h-dvh flex-col">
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
      <main className="w-full flex-1">
        <Outlet />
      </main>
      {!hasCatalogFooter && (
        <>
          <Footer />
          <SuperFooter />
        </>
      )}
    </div>
  )
}

const App = () => (
  <AppProvider>
    <BrowserRouter>
      <Routes>
        <Route element={<HomePage />} path="/">

        <Route element={<HomePages />} index />
        <Route element={<CountrySelectorPage />} path="/country-selector" />
        <Route element={<Navigate replace to="/" />} path="*" />
        <Route element={<WomenPage />} path="/shop/women/view-all" />
        </Route>
      </Routes>
    </BrowserRouter>
  </AppProvider>
)

export default App
