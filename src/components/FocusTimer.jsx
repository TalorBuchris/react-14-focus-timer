import { useEffect, useState } from "react";
import formatTime from "../utils/formatTime.js";

function FocusTimer({ saveSession }) {
  // console.log("render: FocusTimer");
  const [text, setText] = useState("");
  const [isStart, setIsStart] = useState(false);
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    if (!isStart) {
      return;
    }
    const intervalId = setInterval(() => {
      setTimer((prev) => ++prev);
    }, 1000);
    return () => {
      clearInterval(intervalId);
      setTimer(0);
    };
  }, [isStart]);

  // functions
  function handleChange(e) {
    setText(e.target.value);
  }

  function handleClickOnStart() {
    setIsStart(!isStart);
  }

  function handleSaveSession() {
    let finalTime = timer;
    setIsStart(false);
    saveSession({
      topic: text,
      seconds: finalTime,
      distractions: null,
    });
    setText("");
  }

  return (
    <section className="panel">
      <label htmlFor="topic">What are you studying?</label>
      <input
        value={text}
        id="topic"
        type="text"
        placeholder="e.g. React hooks"
        onChange={handleChange}
      />

      <p className="now">Now studying: {text || "..."}</p>
      <p className="clock">{formatTime(timer)}</p>

      <div className="buttons">
        <button onClick={handleClickOnStart}>
          {isStart ? "Pause" : "Start"}
        </button>
        <button>Got distracted</button>
        <button disabled={!text.trim()} onClick={handleSaveSession}>
          Save session
        </button>
      </div>
    </section>
  );
}

export default FocusTimer;
