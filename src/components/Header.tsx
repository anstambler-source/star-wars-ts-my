import Navigation from "./Navigation.tsx";
import HeaderTitle from "./HeaderTitle.tsx";


const Header = () => {

    return (
        <header className="rounded-t-3xl bg-grey">
            <Navigation/>
            <HeaderTitle/>
        </header>
    )
}

export default Header;