import PageLayout from "../page-layout/PageLayout";
import styles from "./TableCurrecyPage.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const currenciesList = [
    {
        name: "usd",
        buyPrice: "85.00",
        flagImage: "usd.png",
        sellPrice: "86.00",
        priority: 1,
    },
    {
        buyPrice: "0.9500",
        flagImage: "eu_usa.png",
        sellPrice: "1.1500",
        priority: 3,
    },
    {
        buyPrice: "93.40",
        flagImage: "eu.png",
        sellPrice: "97.00",
        priority: 2,
    },
    {
        buyPrice: "91.40",
        flagImage: "cny.png",
        sellPrice: "94.00",
        priority: 2,
    },
    {
        buyPrice: "31.40",
        flagImage: "gbp.png",
        sellPrice: "44.00",
        priority: 2,
    },
];

function TableCurrecyPage({ size = 3 }) {
    const groupedCurrencies = [];

    for (let i = 0; i < currenciesList.length; i += size) {
        groupedCurrencies.push(currenciesList.slice(i, i + size));
    }

    return (
        <PageLayout>
            <Swiper
                modules={[Autoplay]}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                loop={true}
                slidesPerView={1}
            >
                {groupedCurrencies.map((group, index) => (
                    <SwiperSlide key={index}>
                        <table className={styles.currencyTable}>
                            <TableHead />
                            <tbody>
                                {group.map((curr) => (
                                    <CurrencyRow
                                        flag={curr.flagImage}
                                        sellRate={curr.sellPrice}
                                        buyRate={curr.buyPrice}
                                        key={curr.flagImage}
                                    />
                                ))}
                            </tbody>
                        </table>
                    </SwiperSlide>
                ))}
            </Swiper>
        </PageLayout>
    );
}

export default TableCurrecyPage;

// Внутренние компоненты для TableCurrecyPage

function TableHead() {
    return (
        <thead>
            <tr>
                <th></th>
                <ColumnHeader title="Покупка" subtitle="we buy at" />
                <ColumnHeader title="Продажа" subtitle="we sell at" />
            </tr>
        </thead>
    );
}

function ColumnHeader({ title, subtitle }) {
    return (
        <th>
            <h4 className={styles.columnTitle}>{title}</h4>
            <span className={styles.columnSubtitle}>{subtitle}</span>
        </th>
    );
}

function CurrencyRow({ flag, buyRate, sellRate }) {
    return (
        <tr>
            <td className={styles.currencyFlagContainer}>
                <img className={styles.currencyFlag} src={flag} alt="" />
            </td>
            <td>{buyRate}</td>
            <td>{sellRate}</td>
        </tr>
    );
}
