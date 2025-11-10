<?php
 $database = new Database();
 $db = $database->getConnection();

 $request_method = $_SERVER["REQUEST_METHOD"];

switch ($request_method) {
    case 'GET':
        // Get all devices
        $query = "SELECT * FROM devices";
        $stmt = $db->prepare($query);
        $stmt->execute();
        $devices = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($devices);
        break;
        
    case 'POST':
        // Create a new device
        $data = json_decode(file_get_contents("php://input"));
        
        $query = "INSERT INTO devices (type, name, settings) VALUES (:type, :name, :settings)";
        $stmt = $db->prepare($query);
        
        $stmt->bindParam(":type", $data->type);
        $stmt->bindParam(":name", $data->name);
        $stmt->bindParam(":settings", json_encode($data->settings));
        
        if ($stmt->execute()) {
            echo json_encode(array("message" => "Device created successfully."));
        } else {
            echo json_encode(array("message" => "Unable to create device."));
        }
        break;
        
    case 'PUT':
        // Update a device
        $data = json_decode(file_get_contents("php://input"));
        
        $query = "UPDATE devices SET type = :type, name = :name, settings = :settings WHERE id = :id";
        $stmt = $db->prepare($query);
        
        $stmt->bindParam(":id", $data->id);
        $stmt->bindParam(":type", $data->type);
        $stmt->bindParam(":name", $data->name);
        $stmt->bindParam(":settings", json_encode($data->settings));
        
        if ($stmt->execute()) {
            echo json_encode(array("message" => "Device updated successfully."));
        } else {
            echo json_encode(array("message" => "Unable to update device."));
        }
        break;
        
    case 'DELETE':
        // Delete a device
        $data = json_decode(file_get_contents("php://input"));
        
        $query = "DELETE FROM devices WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(":id", $data->id);
        
        if ($stmt->execute()) {
            echo json_encode(array("message" => "Device deleted successfully."));
        } else {
            echo json_encode(array("message" => "Unable to delete device."));
        }
        break;
}
?>