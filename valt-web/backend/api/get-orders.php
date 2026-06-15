<?php
require_once "db.php";

$stmt = $pdo->query("SELECT id, user_id, total, status, created_at FROM orders ORDER BY created_at DESC");
$orders = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode(["success" => true, "orders" => $orders]);
