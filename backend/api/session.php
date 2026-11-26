
<?php

require_once __DIR__ . '/../services/AuthService.php';

header("Content-Type: application/json; charset=utf-8");
header("Cache-Control: no-store");

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    http_response_code(405);

    echo json_encode([
        "success" => false,
        "message" => "Method not allowed"
    ]);

    exit;
}

try {
    $db = getDatabaseConnection();
    $username = getCurrentUsername($db);

    if ($username === null) {
        echo json_encode([
            "success" => true,
            "authenticated" => false
        ]);

        exit;
    }

    echo json_encode([
        "success" => true,
        "authenticated" => true,
        "username" => $username
    ]);

} catch (Throwable $e) {
    error_log($e->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "authenticated" => false,
        "message" => "Session check failed"
    ]);
}
