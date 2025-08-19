// App.jsx
import { useRef } from "react";
import OneCurrencyPage from "./pages/one-currency-page/OneCurrencyPage";
import TableCurrecyPage from "./pages/table-currency-page/TableCurrecyPage";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

function App() {
    const outerSwiperRef = useRef(null);

    return (
        <Swiper
            modules={[Autoplay]}
            onSwiper={(swiper) => (outerSwiperRef.current = swiper)}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            speed={1500}
            loop={true}
        >
            <SwiperSlide>
                <OneCurrencyPage valuta="usd.png" />
            </SwiperSlide>
            <SwiperSlide>
                <OneCurrencyPage valuta="cny.png" />
            </SwiperSlide>
            <SwiperSlide>
                <OneCurrencyPage valuta="eu.png" />
            </SwiperSlide>
            <SwiperSlide>
                <TableCurrecyPage outerSwiperRef={outerSwiperRef} />
            </SwiperSlide>
        </Swiper>
    );
}

export default App;
