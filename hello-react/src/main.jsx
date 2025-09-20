import { createRoot } from "react-dom/client"
import { createElement } from "react";


// Essentially we create a div in html and we call it root
// We define the web page in terms of react using the root as a place to add our design to.

const root = createRoot(document.getElementById("root"));

// create react elements
const reactElement = <h1>from JSX!</h1>

// render those elements
root.render(reactElement);

// creating components in react 
function MyOrderedList(){
  return(<ol>
    <li>Apple</li>
    <li>Samsung</li>
    <li>OnePlus</li>
    </ol>)
}

root.render(
  <div>
    <MyOrderedList/>
  </div>
)


// declarative syntax of react js helps us write elements directly
// instead of defining and appending it through vanilla js


/*
const h1 = document.createElement("h1");
h1.textContent = "Hello React";
h1.className = "header";
document.getElementById("root").appendChild(h1);
*/ 

// is REDUCED TO 

// root.render(<h1>Hello React</h1>); // in React