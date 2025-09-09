import { useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Newsletter from "./components/Newsletter";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <Newsletter />
      <Footer />
    </>
  );
}

export default App;
