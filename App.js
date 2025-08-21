{/* <div class="parent">
    <div class="child">
        <h1>I am 1st sibling</h1>
        <h1>I am 2nd sibling</h1>
    </div>
</div> */}
/**
 * What crossorigin react that
 */


// const heading = React.createElement("h1", {id:"heading",class:"headingClass"}, "Hello react");
// Nested html structure
const parent=React.createElement("div",{class:"parent"},React.createElement("div",{class:"child"},[
    React.createElement("h1",{},"I am 1st sibling"),React.createElement("h1",{},"I am 2nd sibling")
])) // for create sibling need to wrap within [] this bracket

console.log("parent",parent) // its return a object and this object is a react element
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
