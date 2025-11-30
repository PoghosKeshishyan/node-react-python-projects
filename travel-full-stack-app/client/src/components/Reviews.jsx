import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

export function Reviews({ reviewsHeading, reviews }) {
    return (
        <div className='Reviews' id='reviews'>
            <h2 className='heading'>
                {reviewsHeading.title}
            </h2>

            <Swiper
                className='mySwiper'
                slidesPerView={1}
                spaceBetween={20}
                loop={reviews.length > 4}
                breakpoints={{
                    640: { slidesPerView: 1 },
                    768: { slidesPerView: 2 },
                    1224: { slidesPerView: 4 },
                }}
                autoplay={{ delay: 2500, disableOnInteraction: false }}
                modules={[Autoplay]}
            >
                {
                    reviews.map(item => (
                        <SwiperSlide key={item.id}>
                            <div className='review'>
                                <img src={`${process.env.REACT_APP_BACKEND_URL}/${item.img_url}`} alt={item.name} />
                                <h3>{item.name}</h3>
                                <p>{item.review}</p>
                            </div>
                        </SwiperSlide>
                    ))
                }
            </Swiper>
        </div>
    );
}