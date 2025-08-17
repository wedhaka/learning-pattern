export const SmallBookListItem = ({book}: any) => {

    const {name, price} = book;

    return (
        <>
            <p>Name: {name}, Price: {price} </p>
        </>
    )
}