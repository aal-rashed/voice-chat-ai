<?php
header("Content-Type: application/json; charset=utf-8");

require_once "config.php"; // تحميل المفتاح من ملف منفصل

$input = json_decode(file_get_contents("php://input"), true);
$userText = $input["message"] ?? "";

if (!$userText) {
    echo json_encode(["error" => "No message received"]);
    exit;
}

$apiKey = GEMINI_API_KEY;

$url = "https://generativelanguage.googleapis.com/v1/models/gemini-3.5-flash:generateContent?key=" . $apiKey;

$payload = [
    "contents" => [
        [
            "parts" => [
                ["text" => $userText]
            ]
        ]
    ]
];

$payloadJson = json_encode($payload);

$ch = curl_init($url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json"
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, $payloadJson);

$response = curl_exec($ch);

if (curl_errno($ch)) {
    echo json_encode(["error" => "Curl error: " . curl_error($ch)]);
    curl_close($ch);
    exit;
}

$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($httpCode >= 400) {
    echo json_encode([
        "error" => "Gemini API returned HTTP error: " . $httpCode,
        "raw" => $response
    ]);
    exit;
}

$json = json_decode($response, true);

if (!$json || !isset($json["candidates"])) {
    echo json_encode([
        "error" => "Unexpected response format from Gemini",
        "raw" => $response
    ]);
    exit;
}

echo $response;
?>
