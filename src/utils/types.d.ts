export interface SWContextValue {
    heroId: string;
    setHeroId: (heroId: string) => void;
}


export interface Hero {
    name: string;
    img: string;
    url: string;
}

export type Characters = Record<string, Hero>
