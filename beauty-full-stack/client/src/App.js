import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { HomePage } from "./pages/HomePage";
import { Footer } from "./components/Footer";
import axios from './axios';

export function App() {
  const [headerData, setHeaderData] = useState(null);
  const [footerData, setFooterData] = useState(null);

  useEffect(() => {
    axios.get('header')
      .then(res => setHeaderData(res.data))
      .catch(err => console.error(err));

    axios.get('footer')
      .then(res => setFooterData(res.data))
      .catch(err => console.error(err));
  }, [])

  return (
    <div className="App">
      {headerData && <Header headerData={headerData} />}
      <HomePage />
      {footerData && <Footer footerData={footerData} />}
    </div>
  );
}