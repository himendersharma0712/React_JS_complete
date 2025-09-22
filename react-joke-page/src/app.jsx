import Joke from "./joke";
import jokesData from "./jokesData";

// we can pass non string props by using {} braces 


// joke App

// export default function App(){
//     return (
//         <main>
//             <Joke setup="I got my daughter a fridge for her birthday." punchline="I can't wait for her face to light up when she opens it."
//                 isPun = {true} />
//             <Joke setup="How did the hacker escape the police?" 
//             punchline= "He just ransomware."
//                 isPun = {true}/>
//             <Joke setup="" 
//             punchline= "He just ransomware."
//                 comments = {
//                     [{author: "", body: {}}] // passing an array
//                 }/>
//             <Joke setup="How did the hacker escape the police?" punchline= "He just ransomware." />
//             <Joke setup="How did the hacker escape the police?" punchline= "He just ransomware."/>
//         </main>
//     )
// }


/* just practice*/

// const pokemon = ["Bulbasaur","Charmander","Squirtle"]

// pokemon.map( (pokemon_name) => {
//     return `<p>${pokemon_name}</p>`
// })



// Rendering Arrays with React 

// export default function App(){
//     let cars = [<h1>Corvette Stingray</h1>, <h2>Subaru</h2>, <h2>Audi R8</h2>, <h2>Lambhorghini Revuelto</h2>]

//     return (
//         <main>
//             {cars}
//         </main>
//     )
// }




// applying mapping to jokes

export default function App() {
    
    const jokeElements = jokesData.map((joke) => {
        return <Joke setup = {joke.setup} punchline= {joke.punchline} />
    })
    return (
        <main>
            {jokeElements}
        </main>
    )
}
