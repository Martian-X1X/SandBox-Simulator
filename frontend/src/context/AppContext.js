import React, { createContext, useState, useEffect, useCallback } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [presets, setPresets] = useState([]);
  const [loading, setLoading] = useState(false);

  // Backend API base URL
  const API_URL = 'http://localhost/device-sandbox-simulator/backend/api';

  /* ------------------------------------------------------------------ */
  /*  Load Canvas Devices from localStorage on mount                    */
  /* ------------------------------------------------------------------ */
  const loadCanvasFromStorage = () => {
    try {
      const saved = localStorage.getItem('canvasDevices');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (error) {
      console.error('Failed to load canvas from localStorage:', error);
    }
    return [];
  };

  const [canvasDevices, setCanvasDevices] = useState(loadCanvasFromStorage);

  /* ------------------------------------------------------------------ */
  /*  Auto-save Canvas Devices to localStorage whenever they change     */
  /* ------------------------------------------------------------------ */
  useEffect(() => {
    try {
      localStorage.setItem('canvasDevices', JSON.stringify(canvasDevices));
    } catch (error) {
      console.error('Failed to save canvas to localStorage:', error);
    }
  }, [canvasDevices]);

  /* ------------------------------------------------------------------ */
  /*  Load Presets from Backend                                         */
  /* ------------------------------------------------------------------ */
  const loadPresets = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/presets`);
      const data = await response.json();

      const parsed = Array.isArray(data)
        ? data.map(p => ({
            ...p,
            devices: typeof p.devices === 'string' ? JSON.parse(p.devices) : p.devices
          }))
        : [];

      setPresets(parsed);
    } catch (error) {
      console.error('Failed to load presets:', error);
      setPresets([]);
    } finally {
      setLoading(false);
    }
  }, [API_URL]);

  useEffect(() => {
    loadPresets();
  }, [loadPresets]);

  /* ------------------------------------------------------------------ */
  /*  Save Preset to Backend                                            */
  /* ------------------------------------------------------------------ */
  const savePreset = async (name) => {
    // Validation: Check if canvas has devices
    if (canvasDevices.length === 0) {
      console.warn('Cannot save preset: No devices on canvas');
      return false;
    }

    // Validation: Check preset name
    if (!name || name.trim().length === 0) {
      console.warn('Cannot save preset: Invalid name');
      return false;
    }

    const presetData = {
      name: name.trim(),
      devices: canvasDevices.map(d => ({
        type: d.type,
        name: d.name,
        settings: { ...d.settings },
        x: d.x,
        y: d.y,
      })),
    };

    try {
      const response = await fetch(`${API_URL}/presets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(presetData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Unknown error' }));
        throw new Error(errorData.message || `HTTP ${response.status}`);
      }

      await loadPresets(); // ← REFRESH LIST
      console.log(`✓ Preset "${name}" saved successfully`);
      return true;

    } catch (error) {
      console.error('❌ Failed to save preset:', error.message);
      // You can add a UI notification here if needed
      return false;
    }
  };

  /* ------------------------------------------------------------------ */
  /*  Load Preset (from PresetManager or drag)                          */
  /* ------------------------------------------------------------------ */
  const loadPreset = (preset) => {
    const restored = preset.devices.map(d => ({
      ...d,
      id: Date.now() + Math.random(), // fresh canvas ID
    }));
    setCanvasDevices(restored);
  };

  /* ------------------------------------------------------------------ */
  /*  Canvas Device Management                                          */
  /* ------------------------------------------------------------------ */
  const addDeviceToCanvas = useCallback((device, dropPos = null) => {
    const newDevice = {
      ...device,
      id: Date.now() + Math.random(),
      settings: {
        power: device.settings?.power ?? false,
        brightness: device.settings?.brightness ?? 0,
        colorTemp: device.settings?.colorTemp ?? 'neutral',
        speed: device.settings?.speed ?? 0,
      },
      x: dropPos?.x ?? 50 + Math.random() * 150,
      y: dropPos?.y ?? 50 + Math.random() * 150,
    };
    setCanvasDevices(prev => [...prev, newDevice]);
  }, []);

  const updateCanvasDevice = useCallback((deviceId, settings) => {
    setCanvasDevices(prev =>
      prev.map(d =>
        d.id === deviceId
          ? { ...d, settings: { ...d.settings, ...settings } }
          : d
      )
    );
  }, []);

  const removeCanvasDevice = useCallback((deviceId) => {
    setCanvasDevices(prev => prev.filter(d => d.id !== deviceId));
  }, []);

  const clearCanvas = useCallback(() => {
    setCanvasDevices([]);
    // Also clear from localStorage
    localStorage.removeItem('canvasDevices');
  }, []);

  /* ------------------------------------------------------------------ */
  /*  Context Value                                                     */
  /* ------------------------------------------------------------------ */
  const value = {
    presets,
    canvasDevices,
    loading,
    addDeviceToCanvas,
    setCanvasDevices,
    updateCanvasDevice,
    removeCanvasDevice,
    clearCanvas,
    savePreset,
    loadPreset,
    loadPresets, // optional: for manual refresh
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};