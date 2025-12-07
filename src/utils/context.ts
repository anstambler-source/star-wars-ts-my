import {createContext} from "react";
import type {SWContextValue} from "./types";

export const SWContext = createContext<SWContextValue>({
    heroId: 'luke',
    setHeroId: (heroId: string) => console.log(heroId)
});