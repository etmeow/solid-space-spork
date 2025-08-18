import OneCurrencyPage from "./pages/one-currency-page/OneCurrencyPage";
import PageLayout from "./pages/page-layout/PageLayout";
import TableCurrecyPage from "./pages/table-currency-page/TableCurrecyPage";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

// мой коммент;

function App() {
    return (
        <>
            <Swiper>
                <SwiperSlide>
                    <OneCurrencyPage valuta={"usd.png"} />
                </SwiperSlide>
                <SwiperSlide>
                    <OneCurrencyPage valuta={"cny.png"} />
                </SwiperSlide>
                <SwiperSlide>
                    <OneCurrencyPage valuta={"eu.png"} />
                </SwiperSlide>
                <SwiperSlide>
                    <TableCurrecyPage size={2} />
                </SwiperSlide>
            </Swiper>
        </>
    );
}

export default App;
