function generate() {
            let name = document.getElementById("nameInput").value;
            let schoolName = document.getElementById("schoolNameInput").value;
            let className = document.getElementById("classNameInput").value;
            let photoFile = document.getElementById("photoInput").files[0];

            if (name.trim() === "" || schoolName.trim() === "" || className.trim() === "" || !photoFile) {
                        alert("Please fill all fields and upload a photo");
                        return;
            }

            document.getElementById("certificate").style.display = "block";
            document.getElementById("downloadBtn").style.display = "inline-block";
            document.getElementById("printBtn").style.display = "inline-block";

            document.getElementById("nameText").innerText = name;
            document.getElementById("schoolNameText").innerText = schoolName;
            document.getElementById("classNameText").innerText = className;

            // Load image to preview
            if (photoFile) {
                        let reader = new FileReader();
                        reader.onload = function (e) {
                                    document.getElementById("userPhoto").src = e.target.result;
                        }
                        reader.readAsDataURL(photoFile);
            }
}

async function downloadPDF() {
            let certificateDiv = document.getElementById("certificate");

            const canvas = await html2canvas(certificateDiv);
            const imgData = canvas.toDataURL("image/jpeg", 1.0);

            const pdf = new jspdf.jsPDF("l", "mm", [210, 297]); // Landscape A4
            pdf.addImage(imgData, "JPEG", 0, 0, 297, 210);
            pdf.save("Certificate.pdf");
}

function printCertificate() {
            const printWindow = window.open('', '', 'width=900,height=600');
            printWindow.document.write(`<img src="${document.getElementById('certificate').children[0].src}" 
        style="position:absolute;top:0;left:0;width:100%;height:100%;">`);
}
