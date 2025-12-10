import Button from "./ui/Button.tsx";
import {NavLink} from "react-router";
import {useContext} from "react";
import {SWContext} from "../utils/context.ts";
import {characters, defaultHero} from "../utils/constants.ts";

const NavItem = ({itemTitle}: { itemTitle: string }) => {
const {heroId} = useContext(SWContext)

    return (
        <NavLink to={`${itemTitle.toLowerCase()}/${heroId in characters ? heroId : defaultHero}`}>
            <Button>{itemTitle}</Button>
        </NavLink>
    )
}

export default NavItem;