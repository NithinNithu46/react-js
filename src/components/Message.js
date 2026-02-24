import React from 'react';

class Message extends React.Component {

    constructor() {
        super()
        this.state = {
            message: 'Welcome to my channel'
        }
    }


    // user defined function

    changeHandle() {
        this.setState({
            message: 'Thanks for Subscribing'
        })
    }

    resetHandler() {
        this.setState({
            message: 'Welcome to my channel'
        })
    }

    render() {
        return (
            <>
                <div className='parent'>
                    <h1 style={{ color: this.state.message === 'Welcome to my channel' ? 'White' : 'gold' }}>{this.state.message}</h1>
                    <button onClick={() => { this.changeHandle() }
                    } style={{ marginRight: '10px' }}>Subscribe</button>
                    <button onClick={() => { this.resetHandler() }}>Reset</button>
                </div>
            </>
        )
    }
}

export default Message


