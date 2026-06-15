<?php
require_once "db.php";

$data = getJsonBody();
$stmt = $pdo->prepare("INSERT INTO products (name, description, price, category, image, stock) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->execute([
  $data["name"] ?? "",
  $data["description"] ?? "",
  $data["price"] ?? 0,
  $data["category"] ?? "Uncategorized",
  $data["image"] ?? "",
  $data["stock"] ?? 0
]);

echo json_encode(["success" => true, "id" => $pdo->lastInsertId()]);
