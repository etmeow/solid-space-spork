import OneCurrencyPage from "./pages/one-currency-page/OneCurrencyPage";
import TableCurrecyPage from "./pages/table-currency-page/TableCurrecyPage";
import PageLayout from "./pages/page-layout/PageLayout";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import AdPage from "./pages/ad-page/AdPage";
import { CurrencyService } from "./API/CurrencyService";
import { useEffect, useState } from "react";
import { sliderSettings, tableRowsSize } from "./appSettings";

function App() {
    const [stageCount, setStageCount] = useState(0);
    const [currenciesList, setCurrenciesList] = useState(null);
    const [currenciesPacks, setCurrenciesPacks] = useState([]);

    const fetchStageCount = async () => {
        const res = await CurrencyService.getStageCount();
        setStageCount(res);
    };

    const fetchCurrenciesList = async () => {
        const res = await CurrencyService.getCurrencyExchangeRatesData();
        const currenciesList = res.verticalCurrenciesList;
        setCurrenciesList(res.verticalCurrenciesList);
        const tmp = [];
        for (let i = 0; i < currenciesList.length; i += tableRowsSize) {
            tmp.push(currenciesList.slice(i, i + tableRowsSize));
        }
        setCurrenciesPacks(tmp);
    };

    const stages = [
        [
            <OneCurrencyPage key="one-currency" valuta={"usd.png"} />,
            ...currenciesPacks.map((pack, index) => (
                <PageLayout key={`page-layout-${index}`}>
                    <TableCurrecyPage pack={pack} />
                </PageLayout>
            )),
            <AdPage key="ad-page" src={"ad1.jpg"} />,
        ],
        [
            <OneCurrencyPage key="one-currency" valuta={"eu.png"} />,
            ...currenciesPacks.map((pack, index) => (
                <PageLayout key={`page-layout-${index}`}>
                    <TableCurrecyPage pack={pack} />
                </PageLayout>
            )),
            <AdPage key="ad-page" src={"ad2.jpg"} />,
        ],
    ];

    useEffect(() => {
        fetchStageCount();
        fetchCurrenciesList();
    });

    console.log(stageCount);

    return (
        <Slider
            {...sliderSettings}
            beforeChange={async () => {
                console.log("123");
            }}
        >
            {stages.map((stage, index) => stage)}
        </Slider>
    );
}

export default App;
