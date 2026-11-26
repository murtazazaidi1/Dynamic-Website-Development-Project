<?php

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/SessionService.php';

// Creates a new user with a randomly generated account name.
function registerUser(PDO $db, string $name, string $password): string
{
    $name = trim($name);

    if (!preg_match('/^[a-zA-Z0-9_-]{1,50}$/', $name)) {
        throw new InvalidArgumentException("Invalid account name");
    }

    if (strlen($password) < 8 || strlen($password) > 72
        || strpos($password, "\0") !== false) {
        throw new InvalidArgumentException(
            "Password must contain between 8 and 72 bytes"
        );
    }

    // Bcrypt is used in the teacher's Set 7 code.
    $hash = password_hash($password, PASSWORD_BCRYPT);

    $insertUser = $db->prepare(
        "INSERT INTO user (gname, email, hash, cid)
         VALUES (:name, :email, :hash, :cid)"
    );

    // Retry if the generated account name already exists.
    for ($attempt = 0; $attempt < 5; $attempt++) {
        $username = $name . "_" . random_int(100000, 999999);

        try {
            $insertUser->execute([
                "name" => $name,
                "email" => $username,
                "hash" => $hash,
                "cid" => "PUBLIC"
            ]);

            return $username;

        } catch (PDOException $e) {
            // MySQL error 1062 means a duplicate value.
            if (($e->errorInfo[1] ?? null) !== 1062) {
                throw $e;
            }
        }
    }

    throw new RuntimeException("Could not generate account name");
}


function loginUser(PDO $db, string $username, string $password): bool
{
    $selectUser = $db->prepare(
        "SELECT uid, hash FROM user WHERE email = :email"
    );

    $selectUser->bindValue(":email", $username);
    $selectUser->execute();

    $user = $selectUser->fetch();

    if (!$user || !$user["hash"]) {
        return false;
    }

    if (!password_verify($password, $user["hash"])) {
        return false;
    }

    setSessionUserId((int) $user["uid"]);

    return true;
}


function getCurrentUsername(PDO $db): ?string
{
    $uid = getSessionUserId();

    if ($uid === null) {
        return null;
    }

    $selectUser = $db->prepare(
        "SELECT email FROM user WHERE uid = :uid"
    );

    $selectUser->execute(["uid" => $uid]);

    $user = $selectUser->fetch();

    return $user ? $user["email"] : null;
}
