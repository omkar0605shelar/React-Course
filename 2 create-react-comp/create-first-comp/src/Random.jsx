function Random() {

  let no = Math.random() * 10;
  return <h1 style={{'backgroundColor' : 'red'}}>Random no is: {Math.round(no)}</h1>
}

export default Random;