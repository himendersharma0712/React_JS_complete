


export default function Entry(props){
    return (
        <article className="journal-entry">
            <div className="main-image-container">
                <img className="main-image" src= {props.img} />
            </div>
            <div className="content-container">
                <img src="src/assets/marker.png"/>
                <span>{props.country}</span>
                <a href={props.googleMapsLink}>View on Google Maps</a>
            <h2>{props.title}</h2>
            <p>{props.dates}</p>
            <p>{props.text}</p>
            </div>
        </article>
    )
}