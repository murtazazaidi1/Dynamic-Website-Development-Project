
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
    $data = json_decode(
        file_get_contents("php://input"),
        true
    );

    if (!is_string($data["username"] ?? null) ||
        !is_string($data["password"] ?? null)) {
        throw new InvalidArgumentException(
            "Username and password are required"
        );
    }

    $db = getDatabaseConnection();

    $username = registerUser(
        $db,
        $data["username"],
        $data["password"]
    );

    http_response_code(201);

    echo json_encode([
        "success" => true,
        "username" => $username,
        "message" => "Account created successfully"
    ]);

} catch (InvalidArgumentException $e) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);

} catch (Throwable $e) {
    error_log($e->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "Registration failed"
    ]);
}
