import { useState } from "react";

function Joke(props) {
  const [isShown, setIsShown] = useState(false);
  const toggleIsShown = () => {
    setIsShown((prev) => !prev);
  };
  return (
    <div className="space-y-3">
      {props.setup && <h1 className="text-4xl">{props.setup}</h1>}
      <p>{isShown && props.punchline}</p>
      <button
        onClick={toggleIsShown}
        className="py-2 px-4 rounded-md bg-sky-400 text-black"
      >
        {isShown ? "Hide Punchline" : "Show Punchline"}
      </button>
    </div>
  );
}

export default Joke;
