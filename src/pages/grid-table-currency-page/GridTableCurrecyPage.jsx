import PageLayout from "../page-layout/PageLayout";
import styles from "./GridTableCurrecyPage.module.css";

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

function GridTableCurrecyPage({ size = 3 }) {
    const groupedCurrencies = [];

    for (let i = 0; i < currenciesList.length; i += size) {
        groupedCurrencies.push(currenciesList.slice(i, i + size));
    }

    return (
        <PageLayout>
            <div className={styles.grid_container}>
                <div className={styles.grid_item}></div>
                <div className={styles.grid_item}>
                    <ColumnHeader title="Покупка" subtitle="we buy at" />
                </div>
                <div className={styles.grid_item}>
                    <ColumnHeader title="Продажа" subtitle="we sell at" />
                </div>

                {groupedCurrencies.map((group, index) =>
                    group.map((curr) => (
                        <CurrencyRow
                            flag={curr.flagImage}
                            sellRate={curr.sellPrice}
                            buyRate={curr.buyPrice}
                            key={curr.flagImage}
                        />
                    ))
                )}
            </div>
        </PageLayout>
    );
}

export default GridTableCurrecyPage;

// Внутренние компоненты для GridTableCurrecyPage

function CurrencyRow({ flag, buyRate, sellRate }) {
    return (
        <>
            <img
                className={styles.grid_item + " " + styles.grid_flag}
                src={flag}
                alt=""
            />
            <div className={styles.grid_item + " " + styles.grid_rate}>
                {buyRate}
            </div>
            <div className={styles.grid_item + " " + styles.grid_rate}>
                {sellRate}
            </div>
        </>
    );
}

function ColumnHeader({ title, subtitle }) {
    return (
        <>
            <h4 className={styles.column_title}>{title}</h4>
            <span className={styles.column_subtitle}>{subtitle}</span>
        </>
    );
}
