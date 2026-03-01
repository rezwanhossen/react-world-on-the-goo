import { Suspense } from "react";
import "./App.css";
import Counrtys from "./components/Countrys/Counrtys";

function App() {
  const countrysPromis = fetch(
    "https://openapi.programming-hero.com/api/all"
  ).then((res) => res.json());
  return (
    <>
      <Suspense fallback={<p>data lodding...</p>}>
        <Counrtys countrysPromis={countrysPromis}></Counrtys>
      </Suspense>
    </>
  );
}

export default App;
