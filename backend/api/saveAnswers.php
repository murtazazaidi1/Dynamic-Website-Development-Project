<?php

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../services/SessionService.php';
require_once __DIR__ . '/../services/AnswerService.php';

header("Content-Type: application/json; charset=utf-8");
header("Cache-Control: no-store");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["success" => false, "message" => "Method not allowed"]);
    exit;
}

$uid = getSessionUserId();

if ($uid === null) {
    http_response_code(401);
    echo json_encode(["success" => false, "message" => "Not logged in"]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

if (!is_array($data)
    || !is_int($data["questionnaireId"] ?? null)
    || $data["questionnaireId"] < 1
    || !is_array($data["answers"] ?? null)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Invalid request"]);
    exit;
}

try {
    saveAnswers(
        getDatabaseConnection(),
        $uid,
        $data["questionnaireId"],
        $data["answers"]
    );

    echo json_encode(["success" => true, "message" => "Answers saved"]);

} catch (InvalidArgumentException $e) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => $e->getMessage()]);

} catch (Throwable $e) {
    error_log($e->getMessage());
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Saving answers failed"]);
}