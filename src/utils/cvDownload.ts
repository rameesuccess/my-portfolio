export function downloadCVFile() {
  const link = document.createElement("a");

  link.href = "/Remedan_Usleyman_CV.pdf";
  link.download = "Remedan_Usleyman_CV.pdf";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
