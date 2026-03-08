
export function DressPreview({dress}) {

    return <div>
        <h2>{dress.id}</h2>
        <p>{dress.title}</p>
        <p>{dress.listPrice.amount}</p>
        {/* <img src={dress.thumbnail} alt="" /> */}
        <img src={`/${dress.thumbnail}`} alt="" />
    </div>
}