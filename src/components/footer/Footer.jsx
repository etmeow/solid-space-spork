import cl from "./Footer.module.css";

function Footer() {
    return (
        <div className={cl.footer}>
            <div>
                <div>
                    <span className={cl.labelRu}>Время</span>
                    <span className={cl.labelEn}>time</span>
                </div>
                <time className={cl.time}>09:30</time>
            </div>

            <div>
                <div>
                    <span className={cl.labelRu}>Дата</span>
                    <span className={cl.labelEn}>date</span>
                </div>
                <time className={cl.date}>26.03.2025</time>
            </div>

            <p className={cl.warning}>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Assumenda, minima.
            </p>
        </div>
    );
}

export default Footer;
