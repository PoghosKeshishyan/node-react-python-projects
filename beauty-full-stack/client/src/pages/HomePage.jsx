import { useEffect, useState } from "react";
import { Intro } from "../components/Intro";
import { Offers } from "../components/Offers";
import { Feedback } from "../components/Feedback";
import axios from '../axios';

export function HomePage() {
  const [introData, setIntroData] = useState(null);
  const [offersData, setOffersData] = useState(null);
  const [feedbackData, setFeedbackData] = useState(null);

  useEffect(() => {
    axios.get('intro')
      .then(res => setIntroData(res.data))
      .catch(err => console.error(err));

    axios.get('offers')
      .then(res => setOffersData(res.data))
      .catch(err => console.error(err));

    axios.get('feedback')
      .then(res => setFeedbackData(res.data))
      .catch(err => console.error(err));
  }, [])

  return (
    <div className="HomePage">
      {introData && <Intro introData={introData} />}
      {offersData && <Offers offersData={offersData} />}
      {feedbackData && <Feedback feedbackData={feedbackData} />}
    </div>
  );
}