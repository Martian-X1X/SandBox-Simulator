import React, { useContext } from "react";
import { useDrag } from "react-dnd";
import { AppContext } from "../context/AppContext";

import LightIcon from "../assets/images/light.png";
import FanIcon from "../assets/images/fan.png";

const PresetItem = ({ preset }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "preset",
    item: preset,
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  const hasLight = preset.devices.some((d) => d.type === "light");
  const hasFan = preset.devices.some((d) => d.type === "fan");
  const iconSrc =
    hasLight && hasFan ? LightIcon : hasLight ? LightIcon : FanIcon;

  return (
    <div ref={drag} className={`preset-button ${isDragging ? "dragging" : ""}`}>
      <img src={iconSrc} alt="" className="preset-icon" />
      <span className="preset-label">{preset.name}</span>
    </div>
  );
};
const PresetManager = () => {
  const { presets, loadPreset } = useContext(AppContext);

  return (
    <div className="sidebar-section">
      <div className="section-title">Saved Presets</div>
      {presets.length === 0 ? (
        <div className="empty-presets">Nothing added yet</div>
      ) : (
        <div className="preset-list">
          {presets.map((preset) => (
            <div
              key={preset.id}
              className="preset-wrapper"
              onClick={() => loadPreset(preset)}
            >
              <PresetItem preset={preset} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PresetManager;
