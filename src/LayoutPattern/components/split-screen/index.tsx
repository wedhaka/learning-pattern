import { SplitScreen } from './split-screen';

const LeftSideComp = () => {
  return (
    <>
      <h2>I am Left</h2>
    </>
  )
}

const RightSideComp = () => {
  return (
    <>
      <h2>I am Right</h2>
    </>
  )
}

function SplitScreenLayoutPattern() {
  return (
    <div className="App">
      <SplitScreen Left={RightSideComp} Right={LeftSideComp} leftWidth={1} rightWidth={3} />
    </div>
  );
}

export default SplitScreenLayoutPattern;