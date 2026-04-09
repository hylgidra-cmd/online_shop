import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import style from './Swiper.module.scss';

// Rasmlaringizni manzillarini import qilish
import img1 from './1354199.jpeg';
import img2 from './anime-jdm.3840x2160.jpg';
import img3 from './b1BfOn.jpg';
import img4 from './CAR-GAMING-212023.png';
import img5 from './wp11542979.jpg';

const banners = [img1, img2, img3, img4, img5];

const MainSwiper = () => {
    return (
        <div className={style.swiperContainer}>
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={10}
                slidesPerView={1}
                navigation={true}
                pagination={{ clickable: true }}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                loop={true}
                className={style.mySwiper}
            >
                {banners.map((img, index) => (
                    <SwiperSlide key={index}>
                        <div className={style.slideItem}>
                            <img src={img} alt={`Slide ${index + 1}`} />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default MainSwiper;