const Router = ReactRouterDOM.HashRouter
const { Routes, Route } = ReactRouterDOM


import { AppHeader } from "./cmps/AppHeader.jsx"
import { Home } from "./pages/Home.jsx"
import { About } from "./pages/About.jsx"
import { Dresses } from "./pages/dreeses.jsx"

export function RootCmp() {
    return (

        <Router>
            <section className="app main-layout">
                <AppHeader />

                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        {/* <Route path="/about" element={<dresses />} /> */}
                        <Route path="/dresses" element={<Dresses />} />
                    </Routes>
                </main>


            </section>

        </Router>
    )

}