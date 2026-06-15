<?php
require_once "../api/db.php";
require_once "../api/auth.php";

$token = $_GET["token"] ?? getBearerToken();
$claims = $token ? verifyJwt($token) : null;

if (!$claims) {
  http_response_code(401);
  echo "<h1>401 Unauthorized</h1><p>Provide a valid JWT via ?token=YOUR_JWT.</p>";
  exit();
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
  $name = $_POST["name"] ?? "";
  $description = $_POST["description"] ?? "";
  $price = $_POST["price"] ?? 0;
  $category = $_POST["category"] ?? "Uncategorized";
  $image = $_POST["image"] ?? "";
  $stock = $_POST["stock"] ?? 0;

  $stmt = $pdo->prepare("INSERT INTO products (name, description, price, category, image, stock) VALUES (?, ?, ?, ?, ?, ?)");
  $stmt->execute([$name, $description, $price, $category, $image, $stock]);
}

$products = $pdo->query("SELECT id, name, price, category, stock FROM products ORDER BY created_at DESC")->fetchAll(PDO::FETCH_ASSOC);
?>
<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Valt Admin</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 2rem; }
    input { padding: 0.5rem; margin: 0.25rem 0; width: 100%; max-width: 400px; }
    button { padding: 0.6rem 1rem; background: #000; color: #fff; border: none; }
    table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
    th, td { border: 1px solid #ddd; padding: 0.5rem; text-align: left; }
  </style>
</head>
<body>
  <h1>Valt Admin Dashboard</h1>
  <h2>Add Product</h2>
  <form method="POST">
    <input name="name" placeholder="Name" required>
    <input name="description" placeholder="Description" required>
    <input name="price" type="number" step="0.01" placeholder="Price" required>
    <input name="category" placeholder="Category" required>
    <input name="image" placeholder="Image URL" required>
    <input name="stock" type="number" placeholder="Stock" required>
    <button type="submit">Save Product</button>
  </form>

  <h2>Products</h2>
  <table>
    <thead>
      <tr><th>ID</th><th>Name</th><th>Price</th><th>Category</th><th>Stock</th></tr>
    </thead>
    <tbody>
      <?php foreach ($products as $product): ?>
        <tr>
          <td><?= htmlspecialchars($product["id"]) ?></td>
          <td><?= htmlspecialchars($product["name"]) ?></td>
          <td>$<?= htmlspecialchars($product["price"]) ?></td>
          <td><?= htmlspecialchars($product["category"]) ?></td>
          <td><?= htmlspecialchars($product["stock"]) ?></td>
        </tr>
      <?php endforeach; ?>
    </tbody>
  </table>
</body>
</html>
