import React from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { AppProvider } from "./context/AppContext";
import DeviceSidebar from "./components/DeviceSidebar";
import PresetManager from "./components/PresetManager";
import TestingCanvas from "./components/TestingCanvas";
import "./App.css";

function App() {
  return (
    <AppProvider>
      <DndProvider backend={HTML5Backend}>
        <div className="app-container">
          <aside className="app-sidebar">
            <DeviceSidebar />
            <PresetManager />
          </aside>
          <main className="app-main">
            <TestingCanvas />
          </main>
        </div>
      </DndProvider>
    </AppProvider>
  );
}

export default App;