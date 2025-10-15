function Hello() {
  let myName = "Omkar"
  let no = 456

  let fullname = () =>{
    return "Omkar Shelar"
  }
  return <h3>
    MessageNo: {no} = Hello This is the future speaking. I am your {fullname()}
  </h3>
}

export default Hello;