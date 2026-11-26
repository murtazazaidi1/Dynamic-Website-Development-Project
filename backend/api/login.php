
<?php

require_once __DIR__ . '/../services/AuthService.php';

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

try {
    startUserSession();

    unset($_SESSION["uid"]);

    $data = json_decode(
        file_get_contents("php://input"),
        true
    );

    if (!is_string($data["username"] ?? null) ||
        !is_string($data["password"] ?? null) ||
        trim($data["username"]) === "" ||
        $data["password"] === "") {

        http_response_code(400);

        echo json_encode([
            "success" => false,
            "authenticated" => false,
            "message" => "Username and password are required"
        ]);

        exit;
    }

    $db = getDatabaseConnection();

    $success = loginUser(
        $db,
        trim($data["username"]),
        $data["password"]
    );

    if (!$success) {
        http_response_code(401);

        echo json_encode([
            "success" => false,
            "authenticated" => false,
            "message" => "Nonexistent user or wrong password"
        ]);

        exit;
    }

    echo json_encode([
        "success" => true,
        "authenticated" => true,
        "username" => getCurrentUsername($db),
        "message" => "Login successful"
    ]);

} catch (Throwable $e) {
    unset($_SESSION["uid"]);

    error_log($e->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "authenticated" => false,
        "message" => "Login failed"
    ]);
}

