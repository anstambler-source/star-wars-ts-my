import Navigation from "./Navigation.tsx";
import HeaderTitle from "./HeaderTitle.tsx";
import {Route, Routes} from "react-router";
import {navItems} from "../utils/constants.ts";


const Header = () => {

    return (
        <header className="rounded-t-3xl bg-grey">
            <Navigation/>
            <Routes>
                {[`${navItems[1]}/:heroId`, '*'].map(path => <Route key={path} path={path} element={<HeaderTitle/>}/>)}
            </Routes>
        </header>
    )
}

export default Header;