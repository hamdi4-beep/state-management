import { useActions, useAllItemIds, useItem } from './hooks'

const Component = ({ id }) => {
  const item = useItem(id)
  const actions = useActions()

  if (!item) return null

  const handleDispatchClick = () =>
    actions.itemCreated()

  const handleUpdateClick = () =>
    actions.itemUpdated(id, `Item ${id} (updated)`)

  const handleDeleteClick = () =>
    actions.itemDeleted(id)

  return (
    <div className="component">
      <p>{item.value}</p>
      
      <div className="actions">
        <button onClick={handleDispatchClick}>Dispatch</button>
        <button onClick={handleUpdateClick}>Update</button>
        <button onClick={handleDeleteClick}>Delete</button>
      </div>
    </div>
  )
}

function App() {
  const allItemIds = useAllItemIds()

  return (
    <div className="App">
      {allItemIds.map(id => (
        <Component
          key={id}
          id={id}
        />
      ))}
    </div>
  )
}

export default App