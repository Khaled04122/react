import "./App.css";
import Greeting from "./components/Greeting/Greeting";
import ClickMe from "./components/Button/ClickMe";
import Disabled from "./components/Button/Disables";
import Header from "./components/Header/Header";
import Paragraph from "./components/Text/Paragraph";
import Grid from "./components/Grid/Grid";
import Myinformation from "./components/Text/Information";
import ReadData from "./components/Data/ReadData";

function App() {
  // js
  const s = "raneem";

  return (
    <>
      {/* html */}
      {/* <Header /> */}
      <Greeting  />
      <ReadData />
      {/* props */}
      {/* self closed */}

      {/* <div className="flex flex-row gap-3 flex-nowrap justify-center">
        <ClickMe />
        <Disabled />
      </div>

      <Paragraph i="Hello, world!" />

      <div className="my-[20px] p-3">
        <Myinformation
          name="sewar"
          age={322}
          major={"ssss"}
          car={true}
        />
      </div>

      <div>
        <Grid />
      </div> */}
    </>
  );
}

export default App;