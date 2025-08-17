export const RegularList = ({items, sourceName, ItemComponent}: any) => {
    return (
        <>
            {items.map((item: any, i:any) => <ItemComponent key={i} {...{[sourceName]: item}} />)}
        </>
    )
}