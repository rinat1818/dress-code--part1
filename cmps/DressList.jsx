const { Link } = ReactRouterDOM
 const{NavLink}= ReactRouterDOM

import { DressPreview } from "./dressPreview.jsx"

export function DressList({ dresses }) {
    console.log(dresses);

    return(
     <section className="book-list">

        <ul className="fluid-grid">
            {dresses.map(dress => (
                <li key={dress.id}>
                    {/* <DressPreview dress={dress} /> */}

 <NavLink to={`/dresses/${dress.id}`}>
              <DressPreview dress={dress} />
            </NavLink>

                    {/* <NavLink to="/dresses">home</NavLink> */}
                </li>
            ))}
        </ul>
    </section >
    )
}
{/* <div className="actions">
            <Link to ={`/book/${book.id}`}>
              <button className="btn-datails">Details</button>
            </Link>
            <button
              onClick={() => onRemoveBook(book.id)}
              className="btn-remove">x</button>
          </div> */}