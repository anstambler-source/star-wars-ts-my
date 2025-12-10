import Header from "./components/Header.tsx";
import Main from "./components/Main.tsx";
import Footer from "./components/Footer.tsx";
import {SWContext} from "./utils/context.ts";
import {useState} from "react";
import {defaultHero} from "./utils/constants.ts";

function App() {
    const [heroId, setHeroId] = useState(defaultHero);

    return (
        <div className={'mx-2'}>
            <SWContext value={{heroId, setHeroId}}>
                <Header/>
                <Main/>
            </SWContext>
            <Footer/>
        </div>
    )
}

export default App
