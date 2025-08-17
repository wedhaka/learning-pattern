export const LargeAuthorListItem = ({author}: any) => {

    const {name, age, country, books} = author;

    return (
        <>
            <h2>{name}</h2>
            <p>Age: {age}</p>
            <p>Country: {country}</p>
            <h2>Books</h2>
            <ul>
                {books.map((book: any, i: any) => <li key={i}>{book}</li>)}
            </ul>
        </>
    )
}