import React, { useState } from 'react';
import LightDevice from './LightDevice';
import FanDevice from './FanDevice';

const DeviceController = ({ device, style }) => {
  const [position, setPosition] = useState({ x: device.x || 20, y: device.y || 20 });
  const [settings, setSettings] = useState(device.settings || { power: false });

  console.log('Rendering DeviceController for device:', device);

  const handleRemove = () => {
    // This would need to be handled by the parent component
    // For now, we'll just hide the device
    const element = document.querySelector(`[data-device-id="${device.id}"]`);
    if (element) {
      element.style.display = 'none';
    }
  };

  const updateSettings = (newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  return (
    <div 
      className="device-on-canvas"
      data-device-id={device.id}
      style={{ ...style, left: `${position.x}px`, top: `${position.y}px` }}
    >
      <button className="remove-device" onClick={handleRemove}>×</button>
      <div className="device-name">{device.name}</div>
      {device.type === 'light' ? (
        <LightDevice device={{ ...device, settings }} updateSettings={updateSettings} />
      ) : (
        <FanDevice device={{ ...device, settings }} updateSettings={updateSettings} />
      )}
    </div>
  );
};

export default DeviceController;