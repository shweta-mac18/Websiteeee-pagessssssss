function uploadDoc() {
    const file = document.getElementById("docFile").files[0];
    if (file) {
        alert("Document uploaded successfully!");
    }
}
