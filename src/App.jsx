import Header from "./components/Header.jsx";
import FocusTimer from "./components/FocusTimer.jsx";
import SessionList from "./components/SessionList.jsx";
import { useEffect, useState } from "react";

function App() {
  console.log("render: App");

  const [sessions, setSessions] = useState([]);
  // { id: sessions[sessions.length - 1] + 1,
  //   topic: "HTML basics",
  //   seconds: 65,
  //   distractions: 2
  // },

  function saveSession(session) {
    setSessions((prev) => [
      ...prev,
      {
        id: sessions[sessions.length - 1] ? sessions[sessions.length - 1].id + 1 : 0,
        topic: session.topic,
        seconds: session.seconds,
        distractions: session.distractions,
      },
    ]);
  }

  useEffect(() => {
    document.title = `Focus Timer (${sessions.length})`
  }, [sessions.length])

  return (
    <div className="app light">
      <Header />
      <FocusTimer saveSession={saveSession} />
      <SessionList sessions={sessions} />
    </div>
  );
}

export default App;
