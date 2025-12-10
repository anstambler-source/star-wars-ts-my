import {createContext} from "react";
import type {SWContextValue} from "./types";
import {defaultHero} from "./constants.ts";

export const SWContext = createContext<SWContextValue>({
    heroId: defaultHero,
    setHeroId: (heroId: string) => console.log(heroId)
});