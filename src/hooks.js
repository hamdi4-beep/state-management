import * as React from 'react'
import { StateContext } from './Provider'

export function useActions() {
    const {dispatch} = React.useContext(StateContext)

    return React.useMemo(() => ({
        "itemCreated": () =>
            dispatch({
                type: 'ADD_ITEM'
            }),
        "itemUpdated": (id, value) =>
            dispatch({
                type: 'UPDATE_ITEM',
                payload: {
                    id,
                    value
                }
            }),
        "itemDeleted": id =>
            dispatch({
                type: 'DELETE_ITEM',
                payload: {
                    id
                }
            })
    }), [dispatch])
}

export const useItem = id => {
    const {state} = React.useContext(StateContext)
    return state.byId[id]
}

export const useAllItemIds = () => {
    const {state} = React.useContext(StateContext)
    return state.allIds
}