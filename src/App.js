import logo from './logo.svg';
import './App.css';
//import FunctionalComponent from './components/FunctionalComponent';
//import ClassComponent from './components/ClassComponent';
//import Message from './components/Message';
//import { Component } from 'react';
import Employee from './components/Employee';
// import Count from './components/Count';
// import Emp from './components/Emp';

function App() {
  return (
    //  <div>
    //  <h1>hello!!! welocme to react!!!</h1>
    //  <h2>hi!!!! enjoy react course</h2>
    //</div>

    //<>
    // <h1>hello!!! welocme to react!!!</h1> 
    //<h2>hi!!!! enjoy react course</h2>
    //< FunctionalComponent />
    //< ClassComponent />
    //  < Message />

    //  </>
    <>
      {/* <FunctionalComponent name='John' subject='React' timings='6PM' />
      <ClassComponent productName='Tshirt' color='white' price='$3' />
      <Message /> */}

      < Employee />
      {/* <Emp /> */}

      {/* <Count /> */}

    </>


    // <fragment>
    // <h1>hello!!! welocme to react!!!</h1>
    //<h2>hi!!!! enjoy react course</h2>
    //</fragment>


  );
}

export default App;
