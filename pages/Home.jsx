const { useState, useEffect } = React


// import { BookList } from "../cmps/BookList.jsx"
import { dressesServis } from "../services/drees.service.js"
import { DressList } from "../cmps/DressList.jsx"

export function Home() {

    const [dresses, setDresses] = useState(null)

    useEffect(() => {
        loadDresses()

    }, [])
    function loadDresses() {

        return dressesServis.query()
            .then(setDresses)
    }

if(!dresses) return <div>
    <h1>hii</h1>
</div>

    return <section className="home">

<div>
<DressList
dresses={dresses}
/>

</div>
    </section>
}
