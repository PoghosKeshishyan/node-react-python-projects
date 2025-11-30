import { useState } from 'react';
import { Link } from 'react-router-dom';

export function Slider({ slider, sliderControls }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const currentSlide = slider[currentIndex];

    const nextSlide = () => {
        if (currentIndex !== slider.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            setCurrentIndex(0);
        }
    };

    const prevSlide = () => {
        if (currentIndex !== 0) {
            setCurrentIndex(currentIndex - 1);
        } else {
            setCurrentIndex(slider.length - 1);
        }
    };

    const updateSlider = (index) => {
        setCurrentIndex(index);
    };

    return (
        <div className='Slider'>
            <div className='slide'>
                <video src={`${process.env.REACT_APP_BACKEND_URL}/${currentSlide.vid_url}`} autoPlay muted loop />
                <h2>{currentSlide.title}</h2>
                <p>{currentSlide.descr}</p>
                <Link to={currentSlide.btn_url} className='btn'>{currentSlide.btn_text}</Link>
            </div>

            <div className='controls'>
                {
                    slider.map((item, index) => (
                        <span
                            key={index}
                            onClick={() => updateSlider(index)}
                            className={`vid-btn ${currentIndex === index ? 'active' : ''}`}
                        />
                    ))
                }
            </div>

            <div className='controls-arrows'>
                <button onClick={prevSlide} className='prev-btn'>
                    <img src={`${process.env.REACT_APP_BACKEND_URL}/${sliderControls.prev_btn_icon_url}`} alt='left-arrow' />
                </button>

                <button onClick={nextSlide} className='next-btn'>
                    <img src={`${process.env.REACT_APP_BACKEND_URL}/${sliderControls.next_btn_icon_url}`} alt='right-arrow' />
                </button>
            </div>
        </div>
    );
}