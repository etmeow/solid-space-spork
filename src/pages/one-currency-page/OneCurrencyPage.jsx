import PageLayout from "../page-layout/PageLayout";
import styles from "./OneCurrencyPage.module.css";

function OneCurrencyPage() {
    return (
        <PageLayout>
            <div>
                <img
                    className={styles.flagImage}
                    src={"usd.png"}
                    alt="USD Flag"
                />

                <div>
                    <div className={styles.rateLabels}>
                        <p className={styles.rateLabelRu}>Покупка</p>
                        <p className={styles.rateLabelEn}>we buy at</p>
                    </div>
                    <div className={styles.rateValue}>85.20</div>
                </div>

                <div>
                    <div className={styles.rateLabels}>
                        <p className={styles.rateLabelRu}>Продажа</p>
                        <p className={styles.rateLabelEn}>we sell at</p>
                    </div>
                    <div className={styles.rateValue}>185.90</div>
                </div>
            </div>
        </PageLayout>
    );
}

export default OneCurrencyPage;
