import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const ControlPanel = ({ deviceId }) => {
  const { canvasDevices, updateCanvasDevice } = useContext(AppContext);

  // useState FIRST — UNCONDITIONAL
  const [speed, setSpeed] = useState(50); // default

  // NOW find device
  const device = canvasDevices.find(d => d.id === deviceId);
  if (!device) return null;

  // Sync speed from device settings ONCE (on mount or when device changes)
  const currentSpeed = device.settings.speed ?? 50;
  if (speed !== currentSpeed) {
    setSpeed(currentSpeed);
  }

  const handleToggle = () => {
    updateCanvasDevice(deviceId, { power: !device.settings.power });
  };

  const handleColorTempChange = (temp) => {
    updateCanvasDevice(deviceId, { colorTemp: temp });
  };

  const handleBrightnessChange = (e) => {
    updateCanvasDevice(deviceId, { brightness: parseInt(e.target.value, 10) });
  };

  const handleSpeedChange = (e) => {
    const value = parseInt(e.target.value, 10);
    setSpeed(value);
    updateCanvasDevice(deviceId, { speed: value });
  };

  const colorMap = {
    warm: '#ffcc80',
    neutral: '#ffffff',
    cool: '#b3e5fc',
    pink: '#f8bbd0',
  };

  return (
    <div className="control-panel">
      <div className="control-panel-header">
        <h3>{device.name} Controls</h3>
      </div>
      <div className="control-panel-content">
        {device.type === 'light' ? (
          <div className="device-controls">
            {/* Power */}
            <div className="control-row">
              <span className="control-label">Power</span>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={!!device.settings.power}
                  onChange={handleToggle}
                />
                <span className="slider"></span>
              </label>
            </div>

            {/* Color Temperature */}
            <div className="control-group">
              <span className="control-label">Color Temperature</span>
              <div className="color-pills">
                {['warm', 'neutral', 'cool', 'pink'].map((temp) => (
                  <button
                    key={temp}
                    className={`color-pill ${device.settings.colorTemp === temp ? 'selected' : ''}`}
                    style={{ backgroundColor: colorMap[temp] }}
                    onClick={() => handleColorTempChange(temp)}
                  />
                ))}
              </div>
            </div>

            {/* Brightness – FILLED SLIDER */}
            <div className="control-group">
              <div className="control-row">
                <span className="control-label">
                  Brightness {device.settings.brightness ?? 50}%
                </span>
              </div>
              <div className="slider-container">
                <div
                  className="slider-fill"
                  style={{ width: `${device.settings.brightness ?? 50}%` }}
                />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={device.settings.brightness ?? 50}
                  onChange={handleBrightnessChange}
                  disabled={!device.settings.power}
                  className="slider-input"
                />
                <div
                  className="slider-thumb"
                  style={{ left: `${device.settings.brightness ?? 50}%` }}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="device-controls">
            {/* Power */}
            <div className="control-row">
              <span className="control-label">Power</span>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={!!device.settings.power}
                  onChange={handleToggle}
                />
                <span className="slider"></span>
              </label>
            </div>

            {/* Fan Speed – FILLED SLIDER */}
            <div className="control-group">
              <div className="control-row">
                <span className="control-label">Speed</span>
                <span className="control-value">{speed}%</span>
              </div>

              <div className="slider-container">
                <div
                  className="slider-fill"
                  style={{ width: `${speed}%` }}
                />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={speed}
                  onChange={handleSpeedChange}
                  disabled={!device.settings.power}
                  className="slider-input"
                />
                <div
                  className="slider-thumb"
                  style={{ left: `${speed}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ControlPanel;