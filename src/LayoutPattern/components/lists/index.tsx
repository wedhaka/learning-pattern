import { authers } from "../../data/authers"
import { books } from "../../data/books"
import { LargeAuthorListItem } from "./authers/LargeListItems"
import { SmallAuthorListItem } from "./authers/SmallListItems"
import { LargeBookListItem } from "./books/LargeListItems"
import { SmallBookListItem } from "./books/SmallListItems"
import { RegularList } from "./regular-list"

export const ListItem = () => {
    return (
        <>
            <RegularList items={authers} sourceName={'author'} ItemComponent={SmallAuthorListItem} />
            <RegularList items={authers} sourceName={'author'} ItemComponent={LargeAuthorListItem} />
            <RegularList items={books} sourceName={'book'} ItemComponent={SmallBookListItem} />
            <RegularList items={books} sourceName={'book'} ItemComponent={LargeBookListItem} />
        </>
    )
}