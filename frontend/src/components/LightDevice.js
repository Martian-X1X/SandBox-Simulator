import React from 'react';

const LightDevice = ({ device, updateSettings }) => {
  const settings = device.settings || {};

  console.log('Rendering LightDevice for device:', device);

  const handleToggle = () => {
    updateSettings({ power: !settings.power });
  };

  const handleColorTempChange = (colorTemp) => {
    updateSettings({ colorTemp });
  };

  const handleBrightnessChange = (e) => {
    updateSettings({ brightness: parseInt(e.target.value) });
  };

  // Calculate light color based on temperature
  const getLightColor = () => {
    if (!settings.power) return '#3e3e42';
    
    switch (settings.colorTemp) {
      case 'warm': return '#ffcc80';
      case 'neutral': return '#ffffff';
      case 'cool': return '#b3e5fc';
      case 'pink': return '#f8bbd0';
      default: return '#ffffff';
    }
  };

  // Calculate light opacity based on brightness
  const getLightOpacity = () => {
    if (!settings.power) return 0.3;
    return (settings.brightness || 50) / 100;
  };

  return (
    <div>
      <div 
        className="light-indicator" 
        style={{ 
          backgroundColor: getLightColor(),
          opacity: getLightOpacity(),
          boxShadow: settings.power ? `0 0 ${(settings.brightness ?? 0) / 10}px ${(settings.brightness || 50) / 5}px ${getLightColor()}` : 'none'
        }}
      ></div>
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
          <label>Color Temperature</label>
          <div className="color-options">
            {['warm', 'neutral', 'cool', 'pink'].map(temp => (
              <div 
                key={temp}
                className={`color-option ${settings.colorTemp === temp ? 'selected' : ''}`}
                style={{ backgroundColor: getColorForTemp(temp) }}
                onClick={() => handleColorTempChange(temp)}
              ></div>
            ))}
          </div>
        </div>
        <div className="control-group">
          <label>Brightness {settings.brightness || 50}%</label>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={settings.brightness ?? 0}
            onChange={handleBrightnessChange}
            disabled={!settings.power}
          />
        </div>
      </div>
    </div>
  );
};

const getColorForTemp = (temp) => {
  switch (temp) {
    case 'warm': return '#ffcc80';
    case 'neutral': return '#ffffff';
    case 'cool': return '#b3e5fc';
    case 'pink': return '#f8bbd0';
    default: return '#ffffff';
  }
};

export default LightDevice;