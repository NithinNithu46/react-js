import React from "react";

function FunctionalComponent({ name, subject, timings }) {
    return (

        <>
            <h1 style={{ backgroundColor: "lightblue", color: 'black', padding: '10px', width: '50%' }}>Welcome to FunctionalComponent!!!!</h1>
            <p>Class starts at 6pm - 7pm </p>
            <h3 style={{ backgroundColor: 'blue', color: 'white', padding: '10px', width: '50%', textAlign: 'center' }}>Hello {name}!!! {subject} class starts at {timings}</h3>
        </>
    )
}
export default FunctionalComponent;


// //arrow functions
// const FunctionalComponent = (props) => {
//     return (

//         <>
//             <h1>Welcome to FunctionalComponent!!!!</h1>
//             <p>Class starts at 6pm - 7pm </p>
//             <h3>Hello{props.name} !!! {props.subject} class starts at {props.timings}</h3>
//         </>
//     )
// }
// export default FunctionalComponent;