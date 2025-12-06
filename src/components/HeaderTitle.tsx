import {characters, type characterType} from "../utils/constants.ts";
import {useParams} from "react-router";

const HeaderTitle = () => {
    const {heroId} = useParams<{heroId: characterType}>();

    if (heroId){
            return (
        <h1 className="text-center text-4xl py-6">{heroId in characters ? characters[heroId].name : 'Luke Skywalker'}</h1>
    )}
    else {return (
        <h1 className="text-center text-4xl py-6">{'Luke Skywalker'}</h1>)}
}

export default HeaderTitle;