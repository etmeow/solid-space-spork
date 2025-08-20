import OneCurrencyPage from "./pages/one-currency-page/OneCurrencyPage";
import TableCurrecyPage from "./pages/table-currency-page/TableCurrecyPage";
import PageLayout from "./pages/page-layout/PageLayout";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import AdPage from "./pages/ad-page/AdPage";

const currenciesList = [
    {
        name: "usd",
        buyPrice: "85.00",
        flagImage: "usd.png",
        sellPrice: "86.00",
    },
    {
        name: "eur",
        buyPrice: "0.9500",
        flagImage: "eu_usa.png",
        sellPrice: "1.1500",
    },
    { name: "gbp", buyPrice: "93.40", flagImage: "eu.png", sellPrice: "97.00" },
    {
        name: "cny",
        buyPrice: "91.40",
        flagImage: "cny.png",
        sellPrice: "94.00",
    },
    {
        name: "jpy",
        buyPrice: "31.40",
        flagImage: "gbp.png",
        sellPrice: "44.00",
    },
];

function App() {
    const settings = {
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        speed: 300,
        autoplaySpeed: 3000,
        cssEase: "linear",
    };

    const size = 3;

    const currenciesPacks = [];
    for (let i = 0; i < currenciesList.length; i += size) {
        currenciesPacks.push(currenciesList.slice(i, i + size));
    }

    return (
        <Slider {...settings}>
            {[
                <OneCurrencyPage key="one-currency" valuta={"usd.png"} />,
                ...currenciesPacks.map((pack, index) => (
                    <PageLayout key={`page-layout-${index}`}>
                        <TableCurrecyPage pack={pack} />
                    </PageLayout>
                )),
                <AdPage key="ad-page" src={"ad1.jpg"} />,
            ]}

            {[
                <OneCurrencyPage key="one-currency" valuta={"eu.png"} />,
                ...currenciesPacks.map((pack, index) => (
                    <PageLayout key={`page-layout-${index}`}>
                        <TableCurrecyPage pack={pack} />
                    </PageLayout>
                )),
                <AdPage key="ad-page" src={"ad2.jpg"} />,
            ]}
        </Slider>
    );
}

export default App;
