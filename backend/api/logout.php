
<?php

require_once __DIR__ . '/../services/SessionService.php';

header("Content-Type: application/json; charset=utf-8");
header("Cache-Control: no-store");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);

    echo json_encode([
        "success" => false,
        "message" => "Method not allowed"
    ]);

    exit;
}

clearUserSession();

echo json_encode([
    "success" => true,
    "authenticated" => false,
    "message" => "Logout successful"
]);
