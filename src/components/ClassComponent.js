import React, { Component } from "react";

class ClassComponent extends Component {
    render() {
        return (


            <>
                <h1 style={{ backgroundColor: 'pink', width: '50%', }}>Welcome to ClassComponent!!!!</h1>
                <h2>Hello</h2>
                <p>product Name:<span>{this.props.productName}</span></p>
                <p>product color:<span>{this.props.color}</span></p>
                <p>product price:<span>{this.props.price}</span></p>

            </>
        )
    }
}
export default ClassComponent;