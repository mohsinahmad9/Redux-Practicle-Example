import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

function Result(props) {
    const list = useSelector(function(state){return state});
    const dispatch = useDispatch()
    console.log(list)
    return (
        <div>
            <h1>Here Result Will be shown</h1>
            <ul>
                {
                    list.map(item=>(
                        <li>{item} <button onClick={()=>dispatch({type:'remove', payload:item})}>x</button></li>
                    ))
                }
            </ul>
        </div>
    );
}

export default Result;