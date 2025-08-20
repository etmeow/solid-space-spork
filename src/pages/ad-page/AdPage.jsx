import styles from "./AdPage.module.css";

function AdPage({ src }) {
    return (
        <div className={styles.adPage}>
            <img src={src} alt="" />
        </div>
    );
}

export default AdPage;
