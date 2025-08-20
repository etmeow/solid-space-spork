import styles from "./TableCurrecyPage.module.css";

function TableCurrecyPage({ pack }) {
    return (
        <div className={styles.currency_table}>
            <HeaderRow />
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

export default TableCurrecyPage;

// ↓ внутренние компоненты без изменений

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
