
import Button from "./ui/Button.tsx";
import {NavLink} from "react-router";

const NavItem = ({itemTitle}: { itemTitle: string }) => {

    return (
        <NavLink to={itemTitle.toLowerCase()}>
            <Button>{itemTitle}</Button>
        </NavLink>
    ) // NavLink eto komponent v kotorom pod kapotom giperssilka 'a href=...', v dannom slu4ae pri najatii na knopku mi peredaem v adresnuu stroku to 4to mi pi6em v 'to=...'
}

export default NavItem;