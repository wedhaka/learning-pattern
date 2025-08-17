export const SmallAuthorListItem = ({author}: any) => {

    const {name, age} = author;

    return (
        <>
            <p>Name: {name}, Age: {age} </p>
        </>
    )
}