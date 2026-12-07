import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import router from "./router";

function App() {

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        {router.map((item, index) => (
          <Route
            key={index}
            path={item.path}
            Component={item.Component}
          />
        ))}

      </Routes>

    </BrowserRouter>
  );
}

export default App;