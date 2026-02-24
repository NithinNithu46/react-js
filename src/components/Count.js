import React, { useState } from 'react';

const Count = () => {
    const [count, setcount] = useState(0)
    console.log("count:", count)

    return (
        <>
            <br />
            <div className='parent'>
                <h1>Count:{count}</h1>
                <button onClick={(e) => setcount(count + 1)}>Increment</button>
                <button onClick={(e) => setcount(count - 1)}>Decrement</button>
                <button onClick={(e) => setcount(0)}>reset</button>
            </div>
        </>
    );
}

export default Count