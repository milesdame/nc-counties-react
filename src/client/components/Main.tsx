import 'bootstrap/dist/css/bootstrap.css';
import React, { useState } from 'react';
import CountdownTimer from '../../CountDownTimer';
import Map from './Map.tsx'
import Nav from './Nav.tsx'
import Card from './Card.tsx';
import { Modal } from './Modal.tsx'

const counties: string[] = ["alamance", "alexander", "alleghany", "anson", "ashe", "avery", "beaufort", "bertie", "bladen", "brunswick", "buncombe", "burke", "cabarrus", "caldwell", "camden", "carteret", "caswell", "catawba", "chatham", "cherokee", "chowan", "clay", "cleveland", "columbus", "craven", "cumberland", "currituck", "dare", "davidson", "davie", "duplin", "durham", "edgecombe", "franklin", "forsyth", "gaston", "gates", "graham", "granville", "greene", "guilford", "halifax", "harnett", "haywood", "henderson", "hertford", "hoke", "hyde", "iredell", "jackson", "johnston", "jones", "lee", "lenoir", "lincoln", "macon", "madison", "martin", "mcdowell", "mecklenburg", "mitchell", "moore", "montgomery", "nash", "new hanover", "northampton", "onslow", "orange", "pamlico", "pasquotank", "pender", "perquimans", "person", "pitt", "polk", "randolph", "richmond", "robeson", "rockingham", "rowan", "rutherford", "sampson", "scotland", "stanly", "stokes", "surry", "swain", "transylvania", "tyrrell", "union", "vance", "wake", "warren", "washington", "watauga", "wayne", "wilkes", "wilson", "yadkin", "yancey"];


export const Main = () => {
    const [timer, setTimer] = useState(0);
    const [allCounties, setAllCounties] = useState<Set<string>>(new Set(counties));
    const [correct, setCorrect] = useState<Set<string>>(new Set);
    const [incorrect, setIncorrect] = useState<string[]>([]);
    const [count, setCount] = useState<number>(0);
    const [mountainCount, setMountainCount] = useState<number>(0);
    const [piedmontCount, setPiedmontCount] = useState<number>(0);
    const [costalCount, setCoastalCount] = useState<number>(0);
    const [gameOver, setGameOver] = useState<boolean>(false);
    
    
    const mountainRegion = new Set(["alleghany", "ashe", "avery", "buncombe", "burke", "caldwell", "cherokee", "clay", "graham", "haywood", "henderson", "jackson", "macon", "madison", "mcdowell", "mitchell", "polk", "rutherford", "swain", "transylvania", "watauga", "wilkes", "yancey"]);

    const piedmontRegion = new Set(["alamance", "alexander", "anson", "cabarrus", "caswell", "chatham", "catawba", "cleveland", "davidson", "davie", "durham", "forsyth", "franklin", "gaston", "granville", "guilford", "iredell", "lee", "lincoln", "mecklenburg", "montgomery", "moore", "orange", "person", "randolph", "richmond", "rockingham", "rowan", "stanly", "stokes", "surry", "union", "vance", "wake", "warren", "yadkin"]);

    const coastalRegion = new Set(["beaufort", "bertie", "bladen", "brunswick", "camden", "carteret", "chowan", "columbus", "craven", "cumberland", "currituck", "dare", "duplin", "edgecombe", "gates", "greene", "halifax", "harnett", "hertford", "hoke", "hyde", "johnston", "jones", "lenoir", "martin", "nash", "new hanover", "northampton", "onslow", "pamlico", "pasquotank", "pender", "perquimans", "pitt", "robeson", "sampson", "scotland", "tyrrell", "washington", "wayne", "wilson"]);

    const [input, setInput] = useState<String>('');
    /**
     * Data in the regions should be structured as follows:
     * {
     *  regionName: [array of county names as strings],
     * }
     * This allows for dynamically tracking regions for various states instead of locking in the structure to NC's three regions 
     */
    const [regions, setRegions] = useState({});

    const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        const attempt: string = event.target.value.toLowerCase();
        setInput(attempt);

        if (allCounties.has(attempt) && !correct.has(attempt)) {
            // If they guess a county that they've not already correctly guessed
                // Push that county onto the list of correct guesses
                setCorrect(prev => new Set([...prev, attempt]));
                // Increment the player's total correct guesses
                setCount(count + 1)

                // Increment the correct region count
                if (mountainRegion.has(attempt)) {
                    setMountainCount(mountainCount + 1);
                } else if (piedmontRegion.has(attempt)) {
                    setPiedmontCount(piedmontCount + 1);
                } else {
                    setCoastalCount(costalCount + 1);
                }

                // Reset the text input to blank
                setInput('');

        } else if (correct.has(attempt)) {
            setInput('');
        }

    }

    const onGameOver = () => {
        setGameOver(true);
    }


    return (
        <div>
            <Nav /> 
            <div className="container text-center">
                <div className="row justify-content-md-center">
                    <div className="col-md-auto">
                        <CountdownTimer 
                            handleChange={handleInput} 
                            total={count} 
                            input={input}
                            timer={timer}
                            setTimer={setTimer}
                            setGameOver={setGameOver}
                            onGameOver={onGameOver}
                        />
                        <Map 
                            correctSet={correct}
                            themeClass=''
                        />
                        <Modal 
                            mountainCount={mountainCount} 
                            piedmontCount={piedmontCount} 
                            costalCount={costalCount} 
                            total={count} 
                            modalOpen={gameOver} />
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Main;