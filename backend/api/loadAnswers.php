<?php

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../services/SessionService.php';
require_once __DIR__ . '/../services/AnswerService.php';

header("Content-Type: application/json; charset=utf-8");
header("Cache-Control: no-store");

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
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

$id = filter_input(INPUT_GET, "id", FILTER_VALIDATE_INT);

if (!$id || $id < 1) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Invalid request"]);
    exit;
}

try {
    $answers = loadAnswers(getDatabaseConnection(), $uid, $id);

    echo json_encode(["success" => true, "answers" => (object) $answers]);

} catch (InvalidArgumentException $e) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => $e->getMessage()]);

} catch (Throwable $e) {
    error_log($e->getMessage());
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Loading answers failed"]);
}