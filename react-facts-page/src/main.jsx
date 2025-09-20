import { createRoot } from "react-dom/client"

import { Fragment } from "react";

import  Header  from "./header.jsx"

import { Main, Footer } from "./main_footer.jsx"

const root = createRoot(document.getElementById("root"));


// jsx -> javascript + xml 


// React components must have a name starting with
// a capitalized letter 

function Page(){
  return (
    <ul>
      <li>React knowledge can be applied to React Native</li>
      <li>React is newer than HTML, CSS</li>
    </ul>
  )
}

// example 1

// root.render(
//    <Page />
// )


// example 2

// root.render(
//   <main>
//   <img src="src/react-logo.png" width="40"/>
//   <h1>React Facts</h1>
//   <ul>
//     <li>Was first released in 2013</li>
//     <li>Was originally created by Jordan Walke</li>
//     <li>Has well over 200k stars on GitHub</li>
//     <li>Is maintained by Meta</li>
//     <li>powers thousands of enterprise apps, including mobile apps</li>
//   </ul>
//   </main>
// )



// Without fragment
// function CompletePage(){
//   return (
//     <div>
//     <header>
//       <img src="src/react-logo.png" width={50} alt="react logo"/>
//     </header>
//     <main>
//       <h1>Reason I am excited to learn React</h1>
//       <ul>
//         <li>React knowledge can be applied to React Native</li>
//         <li>React is newer than HTML, CSS</li>
//       </ul>
//     </main>
//     <footer>
//        <small>&copy; All rights reserved 2025</small>
//     </footer>
//     </div>
//   )
// }

// With Fragment
// function CompletePage(){
//   return (
//     <Fragment>
//     <header>
//       <img src="src/react-logo.png" width={50} alt="react logo"/>
//     </header>
//     <main>
//       <h1>Reason I am excited to learn React</h1>
//       <ul>
//         <li>React knowledge can be applied to React Native</li>
//         <li>React is newer than HTML, CSS</li>
//       </ul>
//     </main>
//     <footer>
//        <small>&copy; All rights reserved 2025</small>
//     </footer>
//     </Fragment>
//   )
// }


// A react component is a function that returns React elements.

// Fragments allow us to avoid using another div to 
// allow multiple elements to be rendered 

// Nesting of Components 
// like header, footer and main in Complete page are child elements
// while completePage is parent element

// With Fragment (second way) using <> and </>
function CompletePage(){
  return (
    <>
    <Header/>
    <Main/>
    <Footer/>
    </>
  )
}

// example 3
root.render(
  <CompletePage/>
)

