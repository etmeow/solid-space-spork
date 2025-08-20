// TableCurrecyPage.jsx
import { useRef, useEffect } from "react";
import PageLayout from "../page-layout/PageLayout";
import styles from "./TableCurrecyPage.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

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

function TableCurrecyPage({ size = 3, outerSwiperRef }) {
    const innerSwiperRef = useRef(null);

    const currenciesPacks = [];
    for (let i = 0; i < currenciesList.length; i += size) {
        currenciesPacks.push(currenciesList.slice(i, i + size));
    }

    const lastSlideNumber = currenciesPacks.length - 1;

    useEffect(() => {
        if (!outerSwiperRef?.current || !innerSwiperRef.current) return;

        const outer = outerSwiperRef.current;
        const inner = innerSwiperRef.current;

        console.log(inner);

        inner.autoplay.stop();

        const handleOuterChange = () => {
            if (outer.activeIndex === 3) {
                outer.autoplay.stop();
                inner.slideTo(0);
                inner.autoplay.start();
            }
        };

        const handleInnerChange = () => {
            if (inner.activeIndex === lastSlideNumber) {
                console.log("inner last page");
                inner.autoplay.stop();
                outer.autoplay.start();
            }
        };

        outer.on("slideChange", handleOuterChange);
        inner.on("slideChange", handleInnerChange);

        return () => {
            outer.off("slideChange", handleOuterChange);
            inner.off("slideChange", handleInnerChange);
        };
    }, [outerSwiperRef, innerSwiperRef]);

    return (
        <PageLayout>
            <HeaderRow />
            <Swiper
                modules={[Autoplay]}
                onSwiper={(swiper) => (innerSwiperRef.current = swiper)}
                autoplay={{ delay: 6000, disableOnInteraction: false }}
                speed={800}
                loop={true}
                slidesPerView={1}
            >
                {currenciesPacks.map((pack, index) => (
                    <SwiperSlide key={index}>
                        <CurrencySlideContent pack={pack} />
                    </SwiperSlide>
                ))}
            </Swiper>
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
