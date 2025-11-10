import React, {
  useState,
  useCallback,
  useRef,
  useContext,
  useEffect,
} from "react";
import { useDrop, useDrag } from "react-dnd";
import { AppContext } from "../context/AppContext";
import DeviceVisualization from "./DeviceVisualization";
import ControlPanel from "./ControlPanel";
import SavePresetModal from "./SavePresetModal";

const DraggableDevice = React.memo(({ device, isSelected, onClick, style }) => {
  const [{ isDragging }, dragRef] = useDrag(
    () => ({
      type: "canvasDevice",
      item: { id: device.id },
      collect: (monitor) => ({
        isDragging: !!monitor.isDragging(),
      }),
    }),
    [device.id]
  );

  return (
    <DeviceVisualization
      device={device}
      isSelected={isSelected}
      onClick={onClick}
      dragRef={dragRef}
      style={{
        ...style,
        opacity: isDragging ? 0.5 : 1,
      }}
    />
  );
});
DraggableDevice.displayName = "DraggableDevice";

const TestingCanvas = () => {
  const {
    canvasDevices,
    setCanvasDevices,
    presets,
    savePreset,
    addDeviceToCanvas,
    updateCanvasDevice,
    clearCanvas,
  } = useContext(AppContext);

  const [selectedDevice, setSelectedDevice] = useState(null);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const canvasRef = useRef(null);

  /* ------------------- Toast Handler ------------------- */
  const triggerToast = useCallback(() => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  }, []);

  /* ------------------- Save Preset ------------------- */
  const handleSavePreset = () => {
    if (canvasDevices.length === 0) return;
    setShowSaveModal(true);
  };

  const handleModalSave = async (name) => {
    const success = await savePreset(name);
    if (success) {
      setShowSaveModal(false);
      triggerToast(); // Show toast
    }
  };

  /* ------------------- Move Device ------------------- */
  const moveCanvasDevice = useCallback(
    (deviceId, x, y) => {
      setCanvasDevices((prev) =>
        prev.map((d) => (d.id === deviceId ? { ...d, x, y } : d))
      );
    },
    [setCanvasDevices]
  );

  /* ------------------- Click Handler ------------------- */
  const handleDeviceClick = useCallback((device) => {
    setSelectedDevice({ id: device.id });
  }, []);

  /* ------------------- Fan Animation ------------------- */
  const getFanAnimationDuration = useCallback((device) => {
    if (!device.settings.power || !device.settings.speed) return "0s";
    const duration = 3 - (device.settings.speed / 100) * 2.8;
    return `${duration}s`;
  }, []);

  /* ------------------- Canvas DROP ------------------- */
  const [{ isOver }, drop] = useDrop(
    () => ({
      accept: ["device", "preset", "canvasDevice"],
      drop: (item, monitor) => {
        const clientOffset = monitor.getClientOffset();
        const canvasRect = canvasRef.current?.getBoundingClientRect();
        if (!canvasRect) return;

        if (item.devices) {
          setCanvasDevices([]);
          let parsedDevices = item.devices;
          if (typeof parsedDevices === "string") {
            try {
              parsedDevices = JSON.parse(parsedDevices);
            } catch {
              return;
            }
          }
          parsedDevices.forEach((d) => addDeviceToCanvas(d));
          return;
        }

        if (item.type === "light" || item.type === "fan") {
          const dropPos = {
            x: clientOffset.x - canvasRect.left,
            y: clientOffset.y - canvasRect.top,
          };
          addDeviceToCanvas(item, dropPos);
          return;
        }

        if (item.id && clientOffset) {
          const x = clientOffset.x - canvasRect.left;
          const y = clientOffset.y - canvasRect.top;
          moveCanvasDevice(item.id, x, y);
        }
      },
      collect: (monitor) => ({ isOver: !!monitor.isOver() }),
    }),
    [addDeviceToCanvas, moveCanvasDevice, setCanvasDevices]
  );

  /* ------------------- Sync Selection ------------------- */
  useEffect(() => {
    if (selectedDevice?.id) {
      const exists = canvasDevices.some((d) => d.id === selectedDevice.id);
      if (!exists) setSelectedDevice(null);
    }
  }, [canvasDevices, selectedDevice?.id]);

  return (
    <div className="testing-canvas">
      {/* Header */}
      <div className="canvas-header">
        <div className="canvas-title">Testing Canvas</div>
        <div className="canvas-actions">
          <button onClick={clearCanvas}>Clear</button>
          <button onClick={handleSavePreset}>Save Preset</button>
        </div>
      </div>

      {/* Canvas Area – FULL HEIGHT */}
      <div
        ref={(node) => {
          drop(node);
          canvasRef.current = node;
        }}
        className={`canvas-area ${isOver ? "drag-over" : ""}`}
      >
        {canvasDevices.map((device) => (
          <DraggableDevice
            key={device.id}
            device={device}
            isSelected={selectedDevice?.id === device.id}
            onClick={() => handleDeviceClick(device)}
            style={{
              left: `${device.x ?? 50}px`,
              top: `${device.y ?? 50}px`,
              ...(device.type === "fan" && {
                "--fan-duration": getFanAnimationDuration(device),
              }),
            }}
          />
        ))}

        {canvasDevices.length === 0 && (
          <div className="empty-canvas-message">Drag devices here</div>
        )}

        {/* TOAST NOTIFICATION – Top Center */}
        {showToast && (
          <div className="preset-saved-toast">
            <div className="toast-icon-wrapper">
              <div className="toast-check-circle">
                <div className="toast-check-icon"></div>
              </div>
            </div>
            <span className="toast-text">Preset saved</span>
            <div className="toast-glow"></div>
          </div>
        )}
      </div>

      {/* Control Panel */}
      {selectedDevice && (
        <ControlPanel
          deviceId={selectedDevice.id}
          onUpdateSettings={(settings) =>
            updateCanvasDevice(selectedDevice.id, settings)
          }
        />
      )}

      {/* Save Modal */}
      <SavePresetModal
        isOpen={showSaveModal}
        onClose={() => setShowSaveModal(false)}
        onSave={handleModalSave}
      />
    </div>
  );
};

export default TestingCanvas;
