
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("utilityForm");
  const calculateBtn = document.getElementById("calculateBtn");
  const resetBtn = document.getElementById("resetBtn");
  const resultsCard = document.getElementById("resultsCard");

  const monthEl = document.getElementById("month");
  const yearEl = document.getElementById("year");
  const gasEl = document.getElementById("gas");
  const electricEl = document.getElementById("electric");
  const waterEl = document.getElementById("water");
  const ccEl = document.getElementById("cc");
  const othersEl = document.getElementById("others");

  const totalEl = document.getElementById("total");
  const indGasEl = document.getElementById("indGas");
  const indElectricEl = document.getElementById("indElectric");
  const indWaterEl = document.getElementById("indWater");
  const indCCEl = document.getElementById("indCC");
  const indOthersEl = document.getElementById("indOthers");
  const netPerPersonEl = document.getElementById("netPerPerson");
  const displayMonthYear = document.getElementById("displayMonthYear");

  const exportImageBtn = document.getElementById("exportImageBtn");
  const exportPdfBtn = document.getElementById("exportPdfBtn");

  // Calculation handler
  calculateBtn.addEventListener("click", () => {
    const month = monthEl.value;
    const year = yearEl.value;

    if (!month || !year) {
      alert("Please select a valid Month and Year.");
      return;
    }

    const gas = Number(gasEl.value) || 0;
    const electric = Number(electricEl.value) || 0;
    const water = Number(waterEl.value) || 0;
    const cc = Number(ccEl.value) || 0;
    const others = Number(othersEl.value) || 0;

    // Calculations
    const total = gas + electric + water + cc + others;

    const indGas = gas / 6;
    const indElectric = (electric - 300) / 5;
    const indWater = (water - 200) / 5;
    const indCC = cc; // as given
    const indOthers = others / 5;

    const netPerPerson = indGas + indElectric + indWater + indCC + indOthers;

    // Display results
    totalEl.textContent = total.toFixed(2);
    indGasEl.textContent = indGas.toFixed(2);
    indElectricEl.textContent = indElectric.toFixed(2);
    indWaterEl.textContent = indWater.toFixed(2);
    indCCEl.textContent = indCC.toFixed(2);
    indOthersEl.textContent = indOthers.toFixed(2);
    netPerPersonEl.textContent = netPerPerson.toFixed(2);
    displayMonthYear.textContent = `${month} ${year}`;

    resultsCard.hidden = false;
    resultsCard.scrollIntoView({ behavior: "smooth" });
  });

  // Reset handler
  resetBtn.addEventListener("click", () => {
    form.reset();
    // Reset default values
    gasEl.value = 6480;
    electricEl.value = 1500;
    ccEl.value = 100;
    othersEl.value = 0;
    resultsCard.hidden = true;
  });

  // Export to Image
  exportImageBtn.addEventListener("click", async () => {
    const element = document.getElementById("resultsContent");

    if (element.hidden) {
      alert("Please calculate first before exporting.");
      return;
    }
    const canvas = await html2canvas(element, { scale: 1, backgroundColor: "#FAF9F6" });
    const link = document.createElement("a");
    link.download = `HajjiVilla_${displayMonthYear.textContent}_Bill.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  });

  // Export to PDF
  exportPdfBtn.addEventListener("click", async () => {
    const element = document.getElementById("resultsContent");

    if (element.hidden) {
      alert("Please calculate first before exporting.");
      return;
    }
    const canvas = await html2canvas(element, { scale: 2, backgroundColor: "#FAF9F6" });
    const imgData = canvas.toDataURL("image/png");

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "pt",
      format: "a4",
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const imgWidth = pageWidth - 80;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(16);
    pdf.text("Hajji Villa Utility Calculator", pageWidth / 2, 40, { align: "center" });

    pdf.setFontSize(12);
    pdf.setFont("helvetica", "normal");
    pdf.text(`Bill for ${displayMonthYear.textContent}`, pageWidth / 2, 60, { align: "center" });

    pdf.addImage(imgData, "PNG", 40, 90, imgWidth, imgHeight);

    pdf.save(`HajjiVilla_${displayMonthYear.textContent}_Bill.pdf`);
  });
});
