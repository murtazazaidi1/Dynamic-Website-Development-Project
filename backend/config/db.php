<?php

// Connects to our MySQL database.
function getDatabaseConnection(): PDO
{
    // SO it Loads credentials from outside the public directory.
    $credentials = require __DIR__ . '/../../credentials.php';

    $host = $credentials['host'];
    $dbname = $credentials['dbname'];
    $username = $credentials['username'];
    $password = $credentials['password'];

    // then it will make the database connection.
    $db = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
        $username,
        $password
    );

    // it shows an error if something goes wrong with a query.
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // then it returns results as associative arrays.
    $db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

    return $db;
}