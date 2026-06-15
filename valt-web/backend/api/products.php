<?php
require_once "db.php";

$stmt = $pdo->query("SELECT id, name, description, price, category, image, stock, created_at FROM products ORDER BY created_at DESC");
$products = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode(["success" => true, "products" => $products]);
