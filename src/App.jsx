// App.jsx
import { useState } from "react";
import "./App.css";
import Cover from "./components/Cover.jsx";
import Announcement from "./components/Announcement.jsx";

function App() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <div className="w-full h-screen flex overflow-hidden">
      {/* Kiri: Cover - Fixed */}
      <div className="w-13/20 hidden md:block h-screen overflow-hidden">
        <Cover isOpened={isOpened} onOpen={() => setIsOpened(true)} />
      </div>

      {/* Kanan: Announcement - Scrollable */}
      <div className="w-full md:w-7/20 h-screen overflow-y-auto">
        <Announcement isOpened={isOpened} onOpen={() => setIsOpened(true)} />
      </div>
    </div>
  );
}

export default App;
