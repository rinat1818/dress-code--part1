const{NavLink}= ReactRouterDOM 


export function AppHeader() {

    return <header className="app-header full main-layout">
        <section className="header-container">
               <h1>dress code always on top</h1>
            <NavLink to="/">home</NavLink>

            <NavLink to="/about">about</NavLink>

        </section>
    </header>
}
