export const BookInfo = ({ book }: any) => {

    const { name, price, title, pages } = book || {};

    return book ? (
        <>
            <h2>{name}</h2>
            <p>{price} years</p>
            <h3>Title: {title}</h3>
            <p>Number of Pages: {pages}</p>
        </>
    ) : (
        <h1>Loading...</h1>
    )
}