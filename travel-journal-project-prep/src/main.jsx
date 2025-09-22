
import { createRoot } from 'react-dom/client'
import App from "./app.jsx"
import Contact from '../components/contact.jsx';

const root = createRoot(document.getElementById('root'));

root.render(<App/>)


// props 


// display variables in JS_XML
// function DisplayName(){
//   const firstname = "John";
//   const lastname = "Doe";

//   return (
//     <h1>Hello , {firstname} {lastname}. Happy new year {new Date().getFullYear()} </h1>
//   )
// }

// root.render(
//   <DisplayName/>
// )


// Contacts app


// function ContactsApp(){
//   return (
//     <>
//       <div>
//       <Contact
//         img="https://github.com/scrimba/learn-react/blob/main/02.%20Data-Driven%20React/08.%20Props%20Part%203%20-%20Create%20a%20contact%20component/images/mr-whiskerson.png?raw=true"
//         name="Mr. Whiskerson"
//         phone="(212) 555-1234"
//         email="mr.whiskaz@catnap.meow"
//       />
//       <Contact
//         img= "https://imgs.search.brave.com/H2fWuFPfy0BRElp5MGT9g9gvnhLeb-6tuJdlr7uhggY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTQw/NTk1MTEzOS9waG90/by9jYXQtd2Vhcmlu/Zy1zdW1tZXItY2xv/dGhpbmcuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPUpjU0lE/RS1yVFhFZHVxLWlw/bEpqUzY2NzJ3OGEz/QWJhOTZoR2w5ZXJs/cW89"
//         name="Mr. Fluffy Kin"
//         phone="(212) 555-1234"
//         email="fluffy@catnap.meow"
//       />
//       <Contact
//         img= "https://imgs.search.brave.com/42EBdsQ1ZQsVbFR4yAgluQJyueE_lsrHzIFD-ru2SY8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzM4L2Y0/LzNkLzM4ZjQzZDRj/ZjMzNmY5NGI2YWM3/ZDEwYWZlNzE5OTNh/LmpwZw"
//         name="Heather"
//         phone="(212) 555-1234"
//         email="felix@catnap.meow"
//       />
//       <Contact
//         img="https://imgs.search.brave.com/eeFcvs5N742X2hU9atSxVuWpicwKJ-DveWUo9-W6jBY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzcxL2Ji/L2E0LzcxYmJhNDc5/ZTE1YzI4YjQ1Njdj/NGE3ZDFmNzFlMGQz/LmpwZw"
//         name="Patrick B."
//         phone="(212) 555-1234"
//         email="bateman@catnap.meow"
//       />
//       </div>
//     </>
//   );
// }

// root.render(
//   <ContactsApp/>
// )



/*

Props in React are objects used to pass data from one component to another, typically from a parent component to its child component. The term "props" stands for "properties" and they function similarly to HTML attributes or function arguments—allowing customization and communication between component

we pass a prop into a component just like we give values to HTML attributes.

< MyComponent attrib1="value" attrib2="value" />

props are passed as object to the component and
as accessed by dot operator.

*/