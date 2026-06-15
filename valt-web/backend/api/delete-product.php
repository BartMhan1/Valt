<?php
require_once "db.php";

$data = getJsonBody();
$stmt = $pdo->prepare("DELETE FROM products WHERE id = ?");
$stmt->execute([$data["id"] ?? 0]);

echo json_encode(["success" => true]);
