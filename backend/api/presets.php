<?php
/**
 * Presets API Endpoint
 * Handles CRUD operations for device presets
 */

$database = new Database();
$db = $database->getConnection();

$request_method = $_SERVER["REQUEST_METHOD"];

switch ($request_method) {
    case 'GET':
        // Get all presets
        try {
            $query = "SELECT * FROM presets ORDER BY created_at DESC";
            $stmt = $db->prepare($query);
            $stmt->execute();
            $presets = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            http_response_code(200);
            echo json_encode($presets);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                "message" => "Failed to retrieve presets",
                "error" => $e->getMessage()
            ]);
        }
        break;
        
    case 'POST':
        // Create a new preset
        try {
            $data = json_decode(file_get_contents("php://input"));
            
            // Validation
            if (!isset($data->name) || empty(trim($data->name))) {
                http_response_code(400);
                echo json_encode(["message" => "Preset name is required"]);
                break;
            }
            
            if (!isset($data->devices) || !is_array($data->devices)) {
                http_response_code(400);
                echo json_encode(["message" => "Invalid devices data"]);
                break;
            }
            
            if (count($data->devices) === 0) {
                http_response_code(400);
                echo json_encode(["message" => "Preset must contain at least one device"]);
                break;
            }
            
            // Sanitize name
            $name = trim($data->name);
            
            // Validate device structure
            foreach ($data->devices as $device) {
                if (!isset($device->type) || !in_array($device->type, ['light', 'fan'])) {
                    http_response_code(400);
                    echo json_encode(["message" => "Invalid device type"]);
                    break 2;
                }
            }
            
            $query = "INSERT INTO presets (name, devices, created_at) VALUES (:name, :devices, NOW())";
            $stmt = $db->prepare($query);
            
            $stmt->bindParam(":name", $name);
            $devicesJson = json_encode($data->devices);
            $stmt->bindParam(":devices", $devicesJson);
            
            if ($stmt->execute()) {
                http_response_code(201);
                echo json_encode([
                    "message" => "Preset created successfully",
                    "id" => $db->lastInsertId()
                ]);
            } else {
                http_response_code(500);
                echo json_encode(["message" => "Failed to create preset"]);
            }
            
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode([
                "message" => "Server error",
                "error" => $e->getMessage()
            ]);
        }
        break;
        
    case 'PUT':
        // Update a preset
        try {
            $data = json_decode(file_get_contents("php://input"));
            
            // Validation
            if (!isset($data->id) || empty($data->id)) {
                http_response_code(400);
                echo json_encode(["message" => "Preset ID is required"]);
                break;
            }
            
            if (!isset($data->name) || empty(trim($data->name))) {
                http_response_code(400);
                echo json_encode(["message" => "Preset name is required"]);
                break;
            }
            
            $query = "UPDATE presets SET name = :name, devices = :devices WHERE id = :id";
            $stmt = $db->prepare($query);
            
            $stmt->bindParam(":id", $data->id);
            $name = trim($data->name);
            $stmt->bindParam(":name", $name);
            $devicesJson = json_encode($data->devices);
            $stmt->bindParam(":devices", $devicesJson);
            
            if ($stmt->execute()) {
                if ($stmt->rowCount() > 0) {
                    http_response_code(200);
                    echo json_encode(["message" => "Preset updated successfully"]);
                } else {
                    http_response_code(404);
                    echo json_encode(["message" => "Preset not found"]);
                }
            } else {
                http_response_code(500);
                echo json_encode(["message" => "Failed to update preset"]);
            }
            
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode([
                "message" => "Server error",
                "error" => $e->getMessage()
            ]);
        }
        break;
        
    case 'DELETE':
        // Delete a preset
        try {
            $data = json_decode(file_get_contents("php://input"));
            
            // Validation
            if (!isset($data->id) || empty($data->id)) {
                http_response_code(400);
                echo json_encode(["message" => "Preset ID is required"]);
                break;
            }
            
            $query = "DELETE FROM presets WHERE id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(":id", $data->id);
            
            if ($stmt->execute()) {
                if ($stmt->rowCount() > 0) {
                    http_response_code(200);
                    echo json_encode(["message" => "Preset deleted successfully"]);
                } else {
                    http_response_code(404);
                    echo json_encode(["message" => "Preset not found"]);
                }
            } else {
                http_response_code(500);
                echo json_encode(["message" => "Failed to delete preset"]);
            }
            
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode([
                "message" => "Server error",
                "error" => $e->getMessage()
            ]);
        }
        break;
        
    default:
        http_response_code(405);
        echo json_encode(["message" => "Method not allowed"]);
        break;
}
?>