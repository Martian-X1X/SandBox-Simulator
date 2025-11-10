import React from 'react';

const FanDevice = ({ device, updateSettings }) => {
  const settings = device.settings || {};

  console.log('Rendering FanDevice for device:', device);

  const handleToggle = () => {
    updateSettings({ power: !settings.power });
  };

  const handleSpeedChange = (e) => {
    updateSettings({ speed: parseInt(e.target.value) });
  };

  // Calculate animation duration based on speed
  const getAnimationDuration = () => {
    if (!settings.power || !settings.speed) return 0;
    // Higher speed = shorter duration = faster rotation
    return 2 - ((settings.speed || 0) / 100) * 1.8; // Range from 2s to 0.2s
  };

  return (
    <div>
      <div className="fan-indicator">
        <div 
          className="fan-blade"
          style={{
            animation: settings.power && settings.speed > 0 ? `spin ${getAnimationDuration()}s linear infinite` : 'none'
          }}
        ></div>
      </div>
      <div className="device-controller">
        <div className="control-group">
          <label>Power</label>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={settings.power || false} 
              onChange={handleToggle}
            />
            <span className="slider"></span>
          </label>
        </div>
        <div className="control-group">
          <label>Speed {settings.speed || 0}%</label>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={settings.speed || 0} 
            onChange={handleSpeedChange}
            disabled={!settings.power}
          />
        </div>
      </div>
    </div>
  );
};

export default FanDevice;