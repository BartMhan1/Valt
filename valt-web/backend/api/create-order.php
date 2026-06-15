<?php
require_once "db.php";

$data = getJsonBody();
$userId = $data["user_id"] ?? 1;
$total = $data["total"] ?? 0;
$status = "pending";

$stmt = $pdo->prepare("INSERT INTO orders (user_id, total, status) VALUES (?, ?, ?)");
$stmt->execute([$userId, $total, $status]);

echo json_encode(["success" => true, "order_id" => $pdo->lastInsertId()]);
