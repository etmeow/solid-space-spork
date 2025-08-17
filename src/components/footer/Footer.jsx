import styles from "./Footer.module.css";

function Footer() {
    return (
        <div className={styles.footer}>
            <div>
                <div>
                    <span className={styles.labelRu}>Время</span>
                    <span className={styles.labelEn}>time</span>
                </div>
                <time className={styles.time}>09:30</time>
            </div>

            <div>
                <div className={styles.labels}>
                    <label className={styles.labelRu}>Дата</label>
                    <label className={styles.labelEn}>date</label>
                </div>
                <time className={styles.time}>26.03.2025</time>
            </div>

            <h3 className={styles.warning}>
                Курсы валют могут отличаться на момент обмена в связи с
                изменением банком условий обмена валют
            </h3>
        </div>
    );
}

export default Footer;
