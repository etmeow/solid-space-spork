// TableCurrecyPage.jsx
import { useRef, useEffect, useState } from "react";
import PageLayout from "../page-layout/PageLayout";
import styles from "./TableCurrecyPage.module.css";
import Slider from "react-slick";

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

function TableCurrecyPage({
    size = 3,
    parentNav,
    isActive,
    onTableSliderComplete,
}) {
    const currenciesPacks = [];
    for (let i = 0; i < currenciesList.length; i += size) {
        currenciesPacks.push(currenciesList.slice(i, i + size));
    }
    const lastSlideNumber = currenciesPacks.length - 1;

    const [tableSlider, setTableSlider] = useState(null);
    const [activeSlide, setActiveSlide] = useState(0);

    const settings = {
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: false,
        speed: 1000,
        autoplaySpeed: 3000,
        cssEase: "linear",
        ref: (slider) => setTableSlider(slider),
        beforeChange: (current, next) => setActiveSlide(next),
        afterChange: (current) => {
            if (current === lastSlideNumber && isActive) {
                console.log("current, isActive");
                tableSlider.slickPause();
                onTableSliderComplete();
            }
        },
    };

    useEffect(() => {
        if (isActive && tableSlider) {
            tableSlider.slickGoTo(0);
            tableSlider.slickPlay();
        }
    }, [isActive, tableSlider]);

    return (
        <PageLayout>
            <HeaderRow />
            <Slider {...settings}>
                {currenciesPacks.map((pack, index) => (
                    <div key={index}>
                        <CurrencySlideContent pack={pack} />
                    </div>
                ))}
            </Slider>
        </PageLayout>
    );
}

export default TableCurrecyPage;

// ↓ внутренние компоненты без изменений
function CurrencySlideContent({ pack }) {
    return (
        <div className={styles.currency_table}>
            {pack.map((curr) => (
                <CurrencyRow
                    flag={curr.flagImage}
                    sellRate={curr.sellPrice}
                    buyRate={curr.buyPrice}
                    key={curr.flagImage}
                />
            ))}
        </div>
    );
}

function HeaderRow() {
    return (
        <div className={[styles.row, styles.header_row].join(" ")}>
            <FlagCell />
            <HeaderCell title="Покупка" subtitle="we buy at" />
            <HeaderCell title="Продажа" subtitle="we sell at" />
        </div>
    );
}

function CurrencyRow({ flag, buyRate, sellRate }) {
    return (
        <div className={[styles.row, styles.currency_row].join(" ")}>
            <FlagCell flag={flag} />
            <CurrencyCell rate={buyRate} />
            <CurrencyCell rate={sellRate} />
        </div>
    );
}

function CurrencyCell({ rate }) {
    return <div className={[styles.cell, styles.rate].join(" ")}>{rate}</div>;
}

function FlagCell({ flag }) {
    if (!flag) return <div className={styles.flag}></div>;
    return <img className={styles.flag} src={flag} alt="" />;
}

function HeaderCell({ title, subtitle }) {
    return (
        <div className={styles.cell}>
            <h4 className={styles.title}>{title}</h4>
            <span className={styles.subtitle}>{subtitle}</span>
        </div>
    );
}
