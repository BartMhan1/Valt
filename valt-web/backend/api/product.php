<?php
require_once "db.php";

$id = isset($_GET["id"]) ? (int)$_GET["id"] : 0;
$stmt = $pdo->prepare("SELECT id, name, description, price, category, image, stock, created_at FROM products WHERE id = ?");
$stmt->execute([$id]);
$product = $stmt->fetch(PDO::FETCH_ASSOC);

echo json_encode(["success" => true, "product" => $product]);
