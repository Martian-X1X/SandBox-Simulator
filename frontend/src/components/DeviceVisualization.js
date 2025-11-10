import React from 'react';

const DeviceVisualization = ({ device, isSelected, onClick, style, dragRef }) => {

  const getDeviceVisualization = () => {
    if (device.type === 'light') {
      return (
        <div className="light-visualization">
          {/* Light glow effect - large */}
          <div 
            className="light-glow-large"
            style={{
              background: device.settings.power ? getLightGlowColor() : 'transparent',
              opacity: device.settings.power ? (device.settings.brightness ?? 0) / 100 * 0.3 : 0,
            }}
          ></div>
          
          {/* Light bulb container */}
          <div className="light-bulb-container">
            {/* Light bulb */}
            <div 
              className="light-bulb"
              style={{
                background: device.settings.power ? 
                  `radial-gradient(112.05% 89.64% at 30% 30%, ${getLightColor()} 0%, ${getLightColor()}86 50%, ${getLightColor()}60 100%)` : 
                  '#364153',
                boxShadow: device.settings.power ? 
                  `0px 0px ${60 * (device.settings.brightness ?? 0) / 100}px ${getLightColor()}60, inset 0px 0px ${20 * (device.settings.brightness ?? 0) / 100}px ${getLightColor()}40` : 
                  'none',
              }}
            >
              {/* Light highlight */}
              <div 
                className="light-highlight"
                style={{
                  opacity: device.settings.power ? 0.4 : 0,
                }}
              ></div>
              
              {/* Light center */}
              <div 
                className="light-center"
                style={{
                  background: device.settings.power ? 
                    `linear-gradient(180deg, ${getLightColor()} 0%, #FFFFFF 100%)` : 
                    '#364153',
                  boxShadow: device.settings.power ? 
                    `0px 0px ${10 * (device.settings.brightness ?? 0) / 100}px ${getLightColor()}` : 
                    'none',
                }}
              ></div>
            </div>
            
            {/* Light bulb base */}
            <div className="light-bulb-base">
              <div className="light-base-line"></div>
              <div className="light-base-line"></div>
              <div className="light-base-line"></div>
              <div className="light-base-line"></div>
            </div>
          </div>
          
          {/* Light glow effect - medium */}
          <div 
            className="light-glow-medium"
            style={{
              background: device.settings.power ? getLightGlowColor() : 'transparent',
              opacity: device.settings.power ? (device.settings.brightness ?? 0) / 100 * 0.6 : 0,
            }}
          ></div>
        </div>
      );
    } else if (device.type === 'fan') {
      const isSpinning = device.settings.power && device.settings.speed > 0;
      
      return (
        <div className="fan-visualization">
          <div className={`fan-rotor ${isSpinning ? 'spinning' : ''}`}>
            {/* Fan motor at center */}
            <div className="fan-motor">
              <div className="fan-motor-center"></div>
            </div>
            
            {/* Fan wings */}
            <div className="fan-wing fan-wing-1">
              <div className="fan-wing-highlight"></div>
            </div>
            <div className="fan-wing fan-wing-2">
              <div className="fan-wing-highlight"></div>
            </div>
            <div className="fan-wing fan-wing-3">
              <div className="fan-wing-highlight"></div>
            </div>
            <div className="fan-wing fan-wing-4">
              <div className="fan-wing-highlight"></div>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

const getLightColor = React.useCallback(() => {
  switch (device.settings.colorTemp) {
    case 'warm': return '#FFE5B4';
    case 'neutral': return '#FFFFFF';
    case 'cool': return '#B3E5FC';
    case 'pink': return '#F8BBD0';
    default: return '#FFFFFF';
  }
}, [device.settings.colorTemp]);

const getLightGlowColor = React.useCallback(() => {
  return getLightColor(); // same logic
}, [getLightColor]);

  return (
    <div
      ref={dragRef}  // Attach drag ref here
      className={`device-visualization ${isSelected ? 'selected' : ''}`}
      style={style}
      onClick={onClick}
    >
      {getDeviceVisualization()}
    </div>
  );
};

export default DeviceVisualization;