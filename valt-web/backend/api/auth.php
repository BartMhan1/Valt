<?php

function base64UrlEncode($data) {
  return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

function base64UrlDecode($data) {
  $padding = strlen($data) % 4;
  if ($padding > 0) {
    $data .= str_repeat('=', 4 - $padding);
  }
  return base64_decode(strtr($data, '-_', '+/'));
}

function createJwt($payload) {
  $secret = getenv("JWT_SECRET") ?: "valt-dev-secret";
  $header = ["alg" => "HS256", "typ" => "JWT"];
  $headerEncoded = base64UrlEncode(json_encode($header));
  $payloadEncoded = base64UrlEncode(json_encode($payload));
  $signature = hash_hmac("sha256", "$headerEncoded.$payloadEncoded", $secret, true);
  $signatureEncoded = base64UrlEncode($signature);
  return "$headerEncoded.$payloadEncoded.$signatureEncoded";
}

function verifyJwt($token) {
  $secret = getenv("JWT_SECRET") ?: "valt-dev-secret";
  $parts = explode(".", $token);
  if (count($parts) !== 3) return null;

  [$headerEncoded, $payloadEncoded, $signatureProvided] = $parts;
  $expected = base64UrlEncode(hash_hmac("sha256", "$headerEncoded.$payloadEncoded", $secret, true));
  if (!hash_equals($expected, $signatureProvided)) return null;

  $payload = json_decode(base64UrlDecode($payloadEncoded), true);
  if (!$payload) return null;
  if (isset($payload["exp"]) && time() >= (int)$payload["exp"]) return null;
  return $payload;
}

function getBearerToken() {
  $headers = getallheaders();
  $auth = $headers["Authorization"] ?? $headers["authorization"] ?? "";
  if (preg_match('/Bearer\s+(.*)$/i', $auth, $matches)) {
    return trim($matches[1]);
  }
  return null;
}
