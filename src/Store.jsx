import { legacy_createStore as createStore } from "redux";

function reducer(state=[], action)
{
    console.log(action)
    switch (action.type)
    {
            case 'add':
                return [...state, action.payload];
            case 'remove':
                return state.filter(item=> item!==action.payload);
            default:
                return state;
    }
}
export const store = createStore(reducer);