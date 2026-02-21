import { useState } from "react";

function CounterLogic() {
  // logic

  let [count, updateCountState] = useState(0);

  const updateCount = () => {
    console.log("count");
    count = count + 1;
    console.log(count);
    updateCountState(count);
  };

  // JSX
  return (
    <>
      {/* React Fragment */}
      <div>
        <h1>{count}</h1>
      </div>

      <div>
        <button onClick={updateCount}>Increment</button>
      </div>
    </>
  );
}

export default CounterLogic;
