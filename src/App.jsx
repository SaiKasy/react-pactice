import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import UseDetProvider from "./context/useDetProvider";
import Layout from "./components/Layout";
import Personalform from "./components/PersonalForm";
import Education from "./components/Education";

function App() {
  return (
    <>
      <UseDetProvider>
        <BrowserRouter>
          <div className="">
            {/* <Layout /> */}
            <Routes>
              <Route path="/" element={<Personalform />} />
              <Route path="/education" element={<Education />} />
            </Routes>
          </div>
        </BrowserRouter>
      </UseDetProvider>
    </>
  );
}

export default App;
