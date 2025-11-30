import { useEffect, useState } from 'react';
import { Header } from '../components/Header';
import { Slider } from '../components/Slider';
import { AboutUs } from '../components/AboutUs';
import { Gallery } from '../components/Gallery';
import { Reviews } from '../components/Reviews';
import { ContactUs } from '../components/ContactUs';
import { Footer } from '../components/Footer';
import axios from '../axios';

export function HomePage() {
  const currentLanguage = localStorage.getItem('lang') || 'en';
  const [headerContent, setHeaderContent] = useState(null);
  const [navbar, setNavbar] = useState(null);
  const [slider, setSlider] = useState(null);
  const [sliderControls, setSliderControls] = useState(null);
  const [aboutUs, setAboutUs] = useState(null);
  const [galleryHeading, setGalleryHeading] = useState(null);
  const [gallery, setGallery] = useState(null);
  const [reviewsHeading, setReviewsHeading] = useState(null)
  const [reviews, setReviews] = useState(null);
  const [contactUs, setContactUs] = useState(null);
  const [footer, setFooter] = useState(null);

  useEffect(() => {
    const loadingData = async () => {
      try {
        const resHeader = await axios.get('header_content');
        const resNavbar = await axios.get(`navbar?lang=${currentLanguage}`);
        const resSlider = await axios.get(`slider?lang=${currentLanguage}`);
        const resSliderControls = await axios.get('slider_control');
        const resAboutUs = await axios.get(`about_us_content?lang=${currentLanguage}`);
        const resGalleryHeading = await axios.get(`gallery_heading?lang=${currentLanguage}`);
        const resGallery = await axios.get(`gallery?lang=${currentLanguage}`);
        const resReviewsHeading = await axios.get(`reviews_heading?lang=${currentLanguage}`);
        const resReviews = await axios.get(`reviews?lang=${currentLanguage}`);
        const resContactUs = await axios.get(`contact_us_content?lang=${currentLanguage}`);
        const resFooter = await axios.get(`footer?lang=${currentLanguage}`);

        setHeaderContent(resHeader.data[0]);
        setNavbar(resNavbar.data);
        setSlider(resSlider.data);
        setSliderControls(resSliderControls.data[0]);
        setAboutUs(resAboutUs.data[0]);
        setGalleryHeading(resGalleryHeading.data[0]);
        setGallery(resGallery.data);
        setReviewsHeading(resReviewsHeading.data[0]);
        setReviews(resReviews.data);
        setContactUs(resContactUs.data[0]);
        setFooter(resFooter.data);
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadingData();
  }, [currentLanguage]);

  return (
    <div className='HomePage'>
      {navbar && <Header headerContent={headerContent} navbar={navbar} />}
      {slider && <Slider slider={slider} sliderControls={sliderControls} />}
      {aboutUs && <AboutUs aboutUs={aboutUs} />}
      {gallery && <Gallery galleryHeading={galleryHeading} gallery={gallery} />}
      {reviews && <Reviews reviewsHeading={reviewsHeading} reviews={reviews} />}
      {contactUs && <ContactUs contactUs={contactUs} />}
      {footer && <Footer footer={footer} />}
    </div>
  );
}