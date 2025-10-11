export const dispatchers = {
    "ADD_ITEM": (data) => {
        const newId = Math.max(...data.allIds) + 1

        return {
            byId: Object.assign({}, data.byId, {
                [newId]: {
                    id: newId,
                    value: `Item ${newId}`
                }
            }),
            allIds: [...data.allIds, newId]
        }
    },
    "UPDATE_ITEM": (data, payload) => {
        const item = data.byId[payload.id]

        if (!item) {
            console.warn(`No item with id: ${payload.id}`)
            return data
        }

        return {
            byId: Object.assign({}, data.byId, {
                [payload.id]: {
                    ...item,
                    value: payload.value
                }
            }),
            allIds: data.allIds
        }
    },
    "DELETE_ITEM": (data, payload) => {
        const draft = {...data.byId}
        delete draft[payload.id]

        return {
            byId: draft,
            allIds: data.allIds.filter(id => id !== payload.id)
        }
    }
}