import PageLayout from "../page-layout/PageLayout";
import styles from "./FlexTableCurrecyPage.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

const currenciesList = [
    {
        name: "usd",
        buyPrice: "85.00",
        flagImage: "usd.png",
        sellPrice: "86.00",
        priority: 1,
    },
    {
        name: "eur",
        buyPrice: "0.9500",
        flagImage: "eu_usa.png",
        sellPrice: "1.1500",
        priority: 3,
    },
    {
        name: "gbp",
        buyPrice: "93.40",
        flagImage: "eu.png",
        sellPrice: "97.00",
        priority: 2,
    },
    {
        name: "cny",
        buyPrice: "91.40",
        flagImage: "cny.png",
        sellPrice: "94.00",
        priority: 2,
    },
    {
        name: "jpy",
        buyPrice: "31.40",
        flagImage: "gbp.png",
        sellPrice: "44.00",
        priority: 2,
    },
];

function FlexTableCurrecyPage({ size = 3 }) {
    const currenciesPacks = [];

    for (let i = 0; i < currenciesList.length; i += size) {
        currenciesPacks.push(currenciesList.slice(i, i + size));
    }

    return (
        <PageLayout>
            <HeaderRow />
            <CurrencyCarousel currenciesPacks={currenciesPacks} />
        </PageLayout>
    );
}

export default FlexTableCurrecyPage;

// Внутренние компоненты для FlexTableCurrecyPage:

function CurrencyCarousel({ currenciesPacks }) {
    return (
        <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            speed={1500}
            loop={true}
            slidesPerView={1}
        >
            {currenciesPacks.map((pack, index) => (
                <SwiperSlide key={index}>
                    <CurrencySlideContent pack={pack} index={index} />
                </SwiperSlide>
            ))}
        </Swiper>
    );
}

function CurrencySlideContent({ pack, index }) {
    return (
        <div key={index} className={styles.currency_table}>
            {pack.map((curr) => (
                <CurrencyRow
                    flag={curr.flagImage}
                    sellRate={curr.sellPrice}
                    buyRate={curr.buyPrice}
                    key={curr.flagImage}
                />
            ))}
            {index === 1 && <h1 className={styles.last}>INFO</h1>}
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
    return <img className={[styles.flag].join(" ")} src={flag} alt="" />;
}

function HeaderCell({ title, subtitle }) {
    return (
        <div className={styles.cell}>
            <h4 className={styles.title}>{title}</h4>
            <span className={styles.subtitle}>{subtitle}</span>
        </div>
    );
}
