import { useState } from "react";
import BootIntro from "./components/BootIntro";
import Dashboard from "./components/Dashboard";
import BackgroundCanvas from "./components/BackgroundCanvas";
import "./index.css";

export default function App() {
  const [ready, setReady] = useState(false);
  return (
    <>
      <BackgroundCanvas />   {/* must be here */}
      <div className="app-foreground">
        {ready ? <Dashboard /> : <BootIntro onFinish={() => setReady(true)} />}
      </div>
    </>
  );
}