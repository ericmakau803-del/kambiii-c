function onScanSuccess(decodedText, decodedResult) {
  document.getElementById("output").innerText = decodedText;

  // Stop scanning after success
  html5QrcodeScanner.clear();
}

function onScanFailure(error) {
  // We ignore scan errors to keep scanning
}

let html5QrcodeScanner = new Html5QrcodeScanner(
  "reader",
  { fps: 10, qrbox: 250 }
);

html5QrcodeScanner.render(onScanSuccess, onScanFailure);
