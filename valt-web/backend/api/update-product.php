<?php
require_once "db.php";

$data = getJsonBody();
$stmt = $pdo->prepare("UPDATE products SET name = ?, description = ?, price = ?, category = ?, image = ?, stock = ? WHERE id = ?");
$stmt->execute([
  $data["name"] ?? "",
  $data["description"] ?? "",
  $data["price"] ?? 0,
  $data["category"] ?? "Uncategorized",
  $data["image"] ?? "",
  $data["stock"] ?? 0,
  $data["id"] ?? 0
]);

echo json_encode(["success" => true]);
