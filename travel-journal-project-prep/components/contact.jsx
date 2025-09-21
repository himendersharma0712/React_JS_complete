

// props is a JSON object
// we can access its properties using 
// . dot operator 


// In JSX, we can use {} to display variable values
// export default function Contact(props){
//     return (
//         <article className="contact-card">
//             <img src={props.img} height={150}/>
//             <h3>{props.name}</h3>
//             <div className="info-group">
//                 <img src="https://github.com/scrimba/learn-react/blob/main/02.%20Data-Driven%20React/08.%20Props%20Part%203%20-%20Create%20a%20contact%20component/images/phone-icon.png?raw=true"/>
//                 <p>{props.phone}</p>
//             </div>
//             <div className="info-group">
//                 <img src="https://github.com/scrimba/learn-react/blob/main/02.%20Data-Driven%20React/08.%20Props%20Part%203%20-%20Create%20a%20contact%20component/images/mail-icon.png?raw=true"/>
//                 <p>{props.email}</p>
//             </div>
//         </article>
//     )
// }


// destructuring objects

export default function Contact({img,name,phone,email}){
    return (
        <article className="contact-card">
            <img src={img} height={150}/>
            <h3>{name}</h3>
            <div className="info-group">
                <img src="https://github.com/scrimba/learn-react/blob/main/02.%20Data-Driven%20React/08.%20Props%20Part%203%20-%20Create%20a%20contact%20component/images/phone-icon.png?raw=true"/>
                <p>{phone}</p>
            </div>
            <div className="info-group">
                <img src="https://github.com/scrimba/learn-react/blob/main/02.%20Data-Driven%20React/08.%20Props%20Part%203%20-%20Create%20a%20contact%20component/images/mail-icon.png?raw=true"/>
                <p>{email}</p>
            </div>
        </article>
    )
}