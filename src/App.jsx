import "./App.css";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./Routes/AppRoutes";
import ScrollToTop from "./Components/Common/ScrollToTop";
import ScrollProgress from "./Components/Common/ScrollProgress";

function App() {
  return (
    <BrowserRouter>
      <ScrollProgress />
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
