# Device Sandbox Simulator

A **React-based smart home device simulator** with drag-and-drop interface, preset management, and persistent state.

---

## 🎯 Features

- **Drag & Drop Interface** – Drag lights and fans onto the canvas
- **Real-time Controls** – Adjust device settings with instant visual feedback
- **Preset Management** – Save and load device configurations
- **Persistent State** – Canvas state survives page refreshes (`localStorage`)
- **API Integration** – Presets stored in MySQL via PHP backend

---

## 🏗️ Architecture

### **Frontend (React)**
```
src/
├── components/
│   ├── ControlPanel.js         # Device settings panel
│   ├── DeviceVisualization.js  # Visual rendering of devices
│   ├── LightDevice.js          # Light-specific controls (modular)
│   ├── FanDevice.js            # Fan-specific controls (modular)
│   ├── DeviceSidebar.js        # Device list sidebar
│   ├── PresetManager.js        # Preset list & loader
│   ├── SavePresetModal.js      # Save preset dialog
│   └── TestingCanvas.js        # Main canvas area
├── context/
│   └── AppContext.js           # Global state management (React Context)
└── App.js                      # Root component with DnD provider
```

**State Management:** React Context API  
**Drag & Drop:** `react-dnd` library  
**Persistence:** `localStorage` (canvas) + MySQL (presets)

---

### **Backend (PHP)**
```
backend/
├── api/
│   ├── index.php      # Router & CORS headers
│   ├── presets.php    # Preset CRUD operations
│   └── devices.php    # Device CRUD operations (future use)
└── config/
    └── database.php   # PDO database connection
```

**Framework:** Pure PHP with PDO  
**Database:** MySQL (via XAMPP)  
**API Style:** RESTful JSON

---

## 📦 Installation


### **1. Frontend Setup**
```bash
# Install dependencies
npm install

# Start development server
npm start
```
Frontend runs on: **http://localhost:3000**

---

### **2. Backend Setup**

1. **Start XAMPP**
   - Start Apache and MySQL

2. **Create Database**
   ```sql
   CREATE DATABASE device_simulator;
   ```

3. **Import Schema**
   - Use the SQL from `database_schema.sql`
   - Or run the CREATE TABLE statements manually

4. **Configure Backend**
   - Place backend folder in: `C:/xampp/htdocs/device-sandbox-simulator/`
   - Update `database.php` if needed (default: root, no password)

5. **Test API**
   - Visit: `http://localhost/device-sandbox-simulator/backend/api/presets`
   - Should return: `[]` or a list of presets

---

### **3. Connect Frontend to Backend**
Update `AppContext.js` if your backend URL differs:
```javascript
const API_URL = 'http://localhost/device-sandbox-simulator/backend/api';
```

---

## 🚀 Usage

### **Adding Devices**
1. Drag a **Light** or **Fan** from the sidebar  
2. Drop it onto the canvas  
3. Click the device to open the control panel  
4. Adjust settings (power, brightness, speed, color temp)

### **Saving Presets**
1. Arrange devices on canvas  
2. Click **Save Preset** button  
3. Enter a name  
4. Preset is saved to MySQL database

### **Loading Presets**
- Click any preset in the sidebar  
- Or drag a preset onto the canvas  
- All devices are restored to their saved state

### **Clearing Canvas**
- Click **Clear** button (also clears `localStorage`)

---

## 🔧 Technical Details

### **Persistence Strategy**
| Data Type | Storage | Survives Refresh? | Purpose |
|-----------|----------|-------------------|----------|
| Canvas State | localStorage | ✅ Yes | Working session |
| Presets | MySQL Database | ✅ Yes | Reusable templates |

### **API Endpoints**
```
GET    /api/presets      # Get all presets
POST   /api/presets      # Create new preset
PUT    /api/presets      # Update preset
DELETE /api/presets      # Delete preset

GET    /api/devices      # Get all devices (future)
POST   /api/devices      # Create device (future)
```

---

## 🧩 Component Modularity

Each device type has its own component:
- `LightDevice.js` – Light-specific UI & logic
- `FanDevice.js` – Fan-specific UI & logic
- `DeviceVisualization.js` – Visual rendering (shared)
- `ControlPanel.js` – Universal control panel

**Benefits:**
- Easy to add new device types  
- Clear separation of concerns  
- Reusable components

---

## 🎨 Animations

- **Fan Rotation** – Speed-based CSS animation  
- **Light Glow** – Brightness-based box shadows  
- **Drag States** – Opacity changes during drag  
- **Toast Notifications** – Fade in/out on save  
- **Hover Effects** – Device selection highlight  

---

## ⚙️ Configuration

### **Database Connection**
Edit `backend/config/database.php`:
```php
private $host = "localhost";
private $db_name = "device_simulator";
private $username = "root";
private $password = "";
```

### **API URL**
Edit `src/context/AppContext.js`:
```javascript
const API_URL = 'http://localhost/device-sandbox-simulator/backend/api';
```

---

## 🐛 Troubleshooting

### **"Failed to load presets"**
- Ensure XAMPP (Apache + MySQL) is running  
- Verify database exists: `device_simulator`  
- Check API URL in `AppContext.js`  
- Check browser console for CORS errors

### **Canvas not persisting**
- Ensure browser localStorage is enabled  
- Clear cache and localStorage  
- Check console for errors

### **Devices not dragging**
- Ensure `react-dnd` is installed:  
  ```bash
  npm install react-dnd react-dnd-html5-backend
  ```
- Check that `DndProvider` wraps the `App`

---

## 📝 Future Enhancements

- [ ] User authentication  
- [ ] Preset sharing between users  
- [ ] More device types (thermostat, camera, etc.)  
- [ ] Schedule/automation system  
- [ ] Mobile responsive design  
- [ ] Undo/redo functionality  
- [ ] Export/import presets as JSON  

---

## 👨‍💻 Author

Built By Abdullah Mohammed Abdul Matin as a demonstration of **React + PHP full-stack development** with state management and REST APIs.
