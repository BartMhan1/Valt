<?php
require_once "db.php";

$data = getJsonBody();
$name = trim($data["name"] ?? "");
$email = trim($data["email"] ?? "");
$passwordRaw = $data["password"] ?? "";

if ($name === "" || $email === "" || $passwordRaw === "") {
  echo json_encode(["success" => false, "message" => "Name, email, and password are required."]);
  exit();
}

$check = $pdo->prepare("SELECT id FROM users WHERE email = ?");
$check->execute([$email]);
if ($check->fetch()) {
  echo json_encode(["success" => false, "message" => "Email already registered."]);
  exit();
}

$password = password_hash($data["password"] ?? "", PASSWORD_DEFAULT);
$stmt = $pdo->prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
$stmt->execute([$name, $email, $password]);

echo json_encode(["success" => true]);
