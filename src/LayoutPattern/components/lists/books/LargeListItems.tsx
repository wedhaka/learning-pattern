export const LargeBookListItem = ({book}: any) => {

    const {name, price, title, pages} = book;

    return (
        <>
            <h2>{name}</h2>
            <p>Price: {price}</p>
            <h2>Title:</h2>
            <p>Title: {title}</p>
            <p># of Pages: {pages}</p>
        </>
    )
}