function Todoitem ({todoName, todoDate, onDeleteItem}) {
  return (
  <div className="container text-left">
    <div className="row kg-row">
      <div className="col-6">
        {todoName}
      </div>
      <div className="col-4">
        {todoDate}
      </div>
      <div className="col-2">
        <button 
        type="button" 
        className="btn btn-danger kg-button"
        onClick={() => onDeleteItem(todoName)}>
          Delete
        </button>
      </div>
    </div>
  </div>)
}

export default Todoitem;