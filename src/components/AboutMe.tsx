import {characters, type characterType, period_month} from "../utils/constants.ts";
import {useContext, useEffect, useState} from "react";
import ErrorPage from "./ErrorPage.tsx";
import {SWContext} from "../utils/context.ts";
import {useParams} from "react-router";

const AboutMe = () => {
    const {heroId = 'luke'} = useParams<{ heroId: characterType }>(); // {heroId = 'luke'} - po defoltu 'luke'
    const {setHeroId} = useContext(SWContext);

    const [hero, setHero] = useState(() => {
        const hero = JSON.parse(localStorage.getItem(heroId)!);
        if (hero && ((Date.now() - hero.timestamp) < period_month)) {
            return hero.payload;
        }
    });

    useEffect(() => {
        setHeroId(heroId);
        if (!hero && heroId in characters) {
            fetch(`${characters[heroId].url}`)
                .then(response => response.json())
                .then(data => {
                    const info = {
                        name: data.name,
                        gender: data.gender,
                        birth_year: data.birth_year,
                        height: data.height,
                        mass: data.mass,
                        hair_color: data.hair_color,
                        skin_color: data.skin_color,
                        eye_color: data.eye_color
                    }
                    setHero(info);
                    localStorage.setItem(heroId, JSON.stringify({
                        payload: info,
                        timestamp: Date.now()
                    }));
                })
        }
    }, [])

    if (hero) {
        return (
            <div className={'flex justify-around'}>
                <div className={'text-[2em] text-justify tracking-widest leading-14 ml-8'}>
                    {Object.keys(hero).map(key => <p key={key}>
                        <span className={'text-3xl capitalize'}>{key.replace('_', ' ')}</span>: {hero[key]}
                    </p>)}</div>
                <div>
                    <img className={'mt-2 rounded-[5%]'} src={characters[heroId].img} alt={characters[heroId].name}/>
                </div>
            </div>
        )
    } else {
        return <ErrorPage/>
    }
}

export default AboutMe;