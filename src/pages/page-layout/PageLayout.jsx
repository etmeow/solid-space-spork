import Footer from "../../components/footer/Footer";
import Header from "../../components/header/Header";
import Main from "../../components/main/Main";
import styles from "./PageLayout.module.css";

function PageLayout({ children }) {
    return (
        <div className={styles.layout}>
            <Header />
            <Main>{children}</Main>
            <Footer />
        </div>
    );
}

export default PageLayout;
