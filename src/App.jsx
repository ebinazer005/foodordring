import Header  from "./component/Header";
import Foodmenu from './component/Foodmenu';
import { CardContextProvider } from "./component/store/cartContext";
function App() {
  return (
    <CardContextProvider>
      <Header />
      <Foodmenu />
      
    </CardContextProvider>
    
  );
}

export default App;
