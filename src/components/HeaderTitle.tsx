import {characters} from "../utils/constants.ts";
import {useContext} from "react";
import {SWContext} from "../utils/context.ts";


const HeaderTitle = () => {
    const {heroId} = useContext(SWContext);


    return (
        <h1 className="text-center text-4xl py-6">{heroId in characters ? characters[heroId].name : 'Error'}</h1>
    )
}

export default HeaderTitle;