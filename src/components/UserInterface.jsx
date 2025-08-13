import React, { useState } from 'react';
import { useDispatch } from 'react-redux';

function UserInterface(props) {
    const [value, setValue] = useState("");
    const dispatch = useDispatch()
    return (
        <div>
            <h1>It is simple user Inteface</h1>
            <input type="text" onChange={(e)=>setValue(e.target.value)} />
            <button onClick={()=>dispatch({type:'add', payload:value})}>Add</button>
        </div>
    );
}

export default UserInterface;