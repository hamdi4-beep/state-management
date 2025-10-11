import React from "react"
import { reducer } from './reducer'
import { data } from './data'

export const StateContext = React.createContext()

function Provider({ children }) {
    const [state, dispatch] = React.useReducer(reducer, data)

    return (
        <StateContext.Provider value={{ state, dispatch }}>
            {children}
        </StateContext.Provider>
    )
}

export default Provider