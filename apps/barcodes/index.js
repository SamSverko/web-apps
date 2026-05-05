window.onload = () => {
    renderBarcodes();
};

const csvInput = document.getElementById("csvInput");
const deleteButton = document.getElementById("deleteBarcodesButton");
const exportButton = document.getElementById("exportBarcodesButton");
const barcodeList = document.getElementById("barcodeList");
const allDetails = document.querySelectorAll("details");

// IMPORT =====================================================================
csvInput.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        const data = parseCSV(reader.result);
        localStorage.setItem("barcodes", JSON.stringify(data));
        renderBarcodes();
    };
    reader.readAsText(file);
});

// EXPORT =====================================================================
exportButton.addEventListener("click", () => {
    const storedBarcodes = localStorage.getItem("barcodes");
    if (!storedBarcodes) {
        alert("No barcodes to export.");
        return;
    }

    const barcodes = JSON.parse(storedBarcodes);
    const headers = Object.keys(barcodes[0]);

    const csvLines = [
        headers.map((h) => `"${h}"`).join(","),
        ...barcodes.map((barcode) =>
            headers.map((h) => `"${barcode[h]}"`).join(","),
        ),
    ];

    const csvContent = csvLines.join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "barcodes.csv";
    a.click();

    URL.revokeObjectURL(url);
});

// DELETE =====================================================================
deleteButton.addEventListener("click", () => {
    if (
        confirm(
            "Are you sure you want to delete all barcodes? This action cannot be undone.",
        )
    ) {
        localStorage.removeItem("barcodes");
        renderBarcodes();
    }
});

// HELPERS ====================================================================
function attachDetailsToggle(detailsContainer) {
    const allDetails = detailsContainer.querySelectorAll("details");

    allDetails.forEach((detail) => {
        detail.addEventListener("toggle", () => {
            if (detail.open) {
                allDetails.forEach((other) => {
                    if (other !== detail) other.open = false;
                });
            }
        });
    });
}

function parseCSV(csvText) {
    const lines = csvText.split("\n").filter(Boolean);
    const headers = lines[0].split(",").map((h) => h.replace(/"/g, ""));

    return lines.slice(1).map((line) => {
        const values = line.split(",").map((v) => v.replace(/"/g, ""));
        const obj = {};
        headers.forEach((header, i) => (obj[header] = values[i]));
        return obj;
    });
}

function renderBarcodes() {
    const storedBarcodes = localStorage.getItem("barcodes");
    barcodeList.innerHTML = "";

    if (!storedBarcodes) {
        barcodeList.style.display = "none";
        toggleButtons();
        return;
    }

    const barcodes = JSON.parse(storedBarcodes);

    barcodes.forEach((barcode) => {
        const li = document.createElement("li");

        const details = document.createElement("details");
        const summary = document.createElement("summary");
        summary.textContent = barcode.Name || "Unnamed";
        details.appendChild(summary);

        const detailsBody = document.createElement("div");
        details.appendChild(detailsBody);

        const svg = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "svg",
        );

        JsBarcode(svg, barcode.Number, {
            displayValue: true,
            format: "CODE128",
            height: 60,
            lineColor: "#000",
            width: 2,
        });

        detailsBody.appendChild(svg);
        li.appendChild(details);
        barcodeList.appendChild(li);
    });

    attachDetailsToggle(barcodeList);

    barcodeList.style.display = "flex";
    toggleButtons();
}

function toggleButtons() {
    const hasData = !!localStorage.getItem("barcodes");
    deleteButton.disabled = !hasData;
    exportButton.disabled = !hasData;
}
