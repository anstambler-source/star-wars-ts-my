import {starWarsInfo} from "../utils/constants.ts";
import Text from "./ui/Text.tsx";
import ErrorPage from "./ErrorPage.tsx";
import {useValidHero} from "./hooks/validHero.ts";

const StarWars = () => {
    const {isValidHero} = useValidHero()

    return isValidHero ? (
        <Text>{starWarsInfo}</Text>
    ) : <ErrorPage />;
}

export default StarWars;