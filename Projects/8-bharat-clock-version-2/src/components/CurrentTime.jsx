import { useState, useEffect } from "react";

function CurrentTime() {
  const [time, setTime] = useState(new Date());

  useEffect(() =>{
    console.log("Interval has been started");

    const intervalId = setInterval(() => {
      setTime(new Date())
    }, 1000);
    return () => {
      clearInterval(intervalId);
      console.log("Interval has stopped");
    }
  }, [])

  return (
    <div>
      <p>This is the current time:{time.getDate()}/{time.getMonth()+1}/{time.getFullYear()} - {time.toLocaleTimeString()}</p>
    </div>
  );
}

export default CurrentTime;