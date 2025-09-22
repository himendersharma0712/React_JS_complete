

export default function Joke({setup,punchline}){

    return (
        <div className="joke">
            {setup && <p><b>{setup}</b></p>}
            <p>{punchline}</p>
            <hr />
        </div>
    )

}