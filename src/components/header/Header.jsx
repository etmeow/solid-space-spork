import styles from "./Header.module.css";

function Header() {
    return (
        <div className={styles.header}>
            <div>
                <h1 className={styles.title}>Курсы обмена валют</h1>
                <p className={styles.subtitle}>exchange rates</p>
            </div>
        </div>
    );
}

export default Header;
