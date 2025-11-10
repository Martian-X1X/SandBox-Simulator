import React, { useContext } from "react";
import { useDrag } from "react-dnd";
import { AppContext } from "../context/AppContext";

// Import your PNG icons
import LightIcon from "../assets/images/light.png";
import FanIcon from "../assets/images/fan.png";

const DeviceItem = ({ type, name }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "device",
    item: { type, name },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  // Choose icon based on type
  const iconSrc = type === "light" ? LightIcon : FanIcon;

  return (
    <div ref={drag} className={`device-item ${isDragging ? "dragging" : ""}`}>
      <img
        src={iconSrc}
        alt={`${type} icon`}
        className="device-icon"
        style={{
          width: "24px",
          height: "24px",
          marginRight: "8px",
          filter: isDragging ? "brightness(0.5)" : "none", // dim when dragging
        }}
      />
      <div className="device-name">{name}</div>
    </div>
  );
};

const DeviceSidebar = () => {
  const { loading } = useContext(AppContext);

  return (
    <div className="sidebar-section">
      <div className="section-title">Devices</div>
      <div className="device-list">
        <DeviceItem type="light" name="Light" />
        <DeviceItem type="fan" name="Fan" />
      </div>
    </div>
  );
};

export default DeviceSidebar;
