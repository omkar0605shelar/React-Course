function CurrentTime() {
  const now = new Date();

  return (
    <div>
      <p>This is the current time:{now.getDate()}/{now.getMonth()+1}/{now.getFullYear()} - {now.toLocaleTimeString()}</p>
    </div>
  );
}

export default CurrentTime;
