import cl from "./Footer.module.css";

function Footer() {
    return (
        <div class={cl.footer}>
            <div>
                <div>
                    <span class={cl.labelRu}>Время</span>
                    <span class={cl.labelEn}>time</span>
                </div>
                <time class={cl.time}>09:30</time>
            </div>

            <div>
                <div>
                    <span class={cl.labelRu}>Дата</span>
                    <span class={cl.labelEn}>date</span>
                </div>
                <time class={cl.date}>26.03.2025</time>
            </div>

            <p class={cl.warning}>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Assumenda, minima.
            </p>
        </div>
    );
}

export default Footer;
