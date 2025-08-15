import styles from "./Footer.module.css";

function Footer() {
    return (
        <div className={styles.footer}>
            <div>
                <div>
                    <span>Время</span>
                    <span>time</span>
                </div>
                <time>09:30</time>
            </div>

            <div>
                <div>
                    <span>Дата</span>
                    <span>date</span>
                </div>
                <time>26.03.2025</time>
            </div>

            <p>
                Курсы валют могут отличаться на момент обмена в связи с
                изменением банком условий обмена валют
            </p>
        </div>
    );
}

export default Footer;
