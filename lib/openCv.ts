import { cvFileName, cvUrl } from "@/constants/site";

function downloadCv() {
  const link = document.createElement("a");
  link.href = cvUrl;
  link.download = cvFileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export function openOrDownloadCv() {
  const popup = window.open(cvUrl, "_blank");

  if (!popup || popup.closed || typeof popup.closed === "undefined") {
    downloadCv();
    return;
  }

  popup.opener = null;
}
