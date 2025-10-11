import { dispatchers } from './dispatchers'

export function reducer(state, action) {
    if (!dispatchers[action.type]) {
        console.warn(`No dispatcher for action type: ${action.type}`)
        return state
    }
    
    return dispatchers[action.type](state, action.payload)
}