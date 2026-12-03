import Disables from "./components/Button/Disables";
import Greeting from "./components/Greeting/Greeting";
import ClickMe from "./components/Button/ClickMe";
import "./App.css"
import Header from "./components/Header/Header";
import Paragraph from "./components/Text/paragraph";
import Grid from "./components/Grid/Grid";
import Test from "./components/test";

function App(){
return(
   <>
       <Header/>
       <Greeting />
       {/* self closed */}

       <div  className="flex flex-row gap-3 flex-nowrap justify-center">
         <ClickMe/>
         <Disables/>
       </div>

       <div>
        <Paragraph/>
       </div>

       <div>
        <Grid/>
       </div>
   </>
 );
}


export default App;
// component based archetecture => cba