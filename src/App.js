import { v4 as uuid } from "uuid";
import Chat from "./Chat";

function App() {

  let sessionId = localStorage.getItem("sessionId");

  if (!sessionId) {
    sessionId = uuid();
    localStorage.setItem("sessionId", sessionId);
  }

  return <Chat sessionId={sessionId} />;
}

export default App;