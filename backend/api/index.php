<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *"); // Allow all origins
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS"); // Allow these methods
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Handle preflight OPTIONS requests
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once '../config/database.php';

// Get the requested URL
 $url = isset($_GET['url']) ? $_GET['url'] : '';
 $url = rtrim($url, '/');
 $url = explode('/', $url);

// Route the request
switch ($url[0]) {
    case 'devices':
        require_once 'devices.php';
        break;
    case 'presets':
        require_once 'presets.php';
        break;
    default:
        http_response_code(404);
        echo json_encode(array("message" => "Endpoint not found"));
        break;
}
?>