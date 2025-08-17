import { ListItem } from './components/lists';
import { LargeBookListItem } from './components/lists/books/LargeListItems';
import { Modal } from './components/modal';
import SplitScreenLayoutPattern from './components/split-screen';
import { books } from './data/books';


function LayoutPattern() {
  return (
    <>
      {/* <SplitScreenLayoutPattern /> */}
      {/* <ListItem /> */}
      <Modal>
        <LargeBookListItem book={books[0]} />
      </Modal>
    </>
  );
}

export default LayoutPattern;
