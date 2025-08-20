// App.jsx
import { useEffect, useRef, useState } from "react";
import OneCurrencyPage from "./pages/one-currency-page/OneCurrencyPage";
import TableCurrecyPage from "./pages/table-currency-page/TableCurrecyPage";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function App() {
    const [appSlider, setAppSlider] = useState(null);
    const [activeSlide, setActiveSlide] = useState(0);
    const [isAppSliderPlaying, setIsAppSliderPlaying] = useState(true);

    const settings = {
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: isAppSliderPlaying,
        speed: 300,
        autoplaySpeed: 3000,
        cssEase: "linear",
        ref: (slider) => setAppSlider(slider),
        beforeChange: (current, next) => {
            setActiveSlide(next);
            if (next === 3) {
                setIsAppSliderPlaying(false);
            }
        },
    };

    return (
        <Slider {...settings}>
            <OneCurrencyPage valuta={"usd.png"} />
            <OneCurrencyPage valuta={"cny.png"} />
            <OneCurrencyPage valuta={"eu.png"} />
            <TableCurrecyPage
                parentNav={appSlider}
                isActive={activeSlide === 3}
                onTableSliderComplete={() => {
                    setIsAppSliderPlaying(true);
                    appSlider.slickPlay();
                }}
            />
        </Slider>
    );
}

export default App;
