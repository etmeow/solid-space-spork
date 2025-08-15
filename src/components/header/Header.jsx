import cl from "./Header.module.css";

function Header() {
    return (
        <div className={cl.header}>
            <div>
                <h1 className={cl.title}>Курсы обмена валют</h1>
                <p className={cl.subtitle}>exchange rates</p>
            </div>
        </div>
    );
}

export default Header;
