<?php
require_once "db.php";
require_once "auth.php";

$data = getJsonBody();
$stmt = $pdo->prepare("SELECT id, name, email, password FROM users WHERE email = ?");
$stmt->execute([$data["email"] ?? ""]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if ($user && password_verify($data["password"] ?? "", $user["password"])) {
  $token = createJwt([
    "user_id" => (int)$user["id"],
    "email" => $user["email"],
    "exp" => time() + 3600
  ]);
  unset($user["password"]);
  echo json_encode(["success" => true, "token" => $token, "user" => $user]);
} else {
  echo json_encode(["success" => false, "message" => "Invalid credentials"]);
}
