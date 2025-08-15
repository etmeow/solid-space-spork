import cl from "./Header.module.css";

function Header() {
    return (
        <div class={cl.header}>
            <div>
                <h1 class={cl.title}>Курсы обмена валют</h1>
                <p class={cl.subtitle}>exchange rates</p>
            </div>
        </div>
    );
}

export default Header;
