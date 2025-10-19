const ErrorMessage = (items) => {
  return (
    <>
      {items.length === 0 && <h3>List is empty. I am still hungary</h3>}
    </>
  )
}

export default ErrorMessage;