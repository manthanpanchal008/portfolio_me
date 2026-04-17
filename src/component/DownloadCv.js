import React from 'react';
import { Download } from 'lucide-react';

const DownloadCv = () => {
    const handleDownloadCV = () => {
        const cvUrl = "https://drive.google.com/uc?export=download&id=1ulCsEDAOnCTsdzxS5nEM0TaJ5xUBXQkG"
        const downloadLink = document.createElement("a");
        downloadLink.href = cvUrl;
        downloadLink.download = "Manthan_Panchal_CV.pdf";
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
      };
      
  return (
    <button className="btn-premium btn-primary-filled" onClick={handleDownloadCV}>
      Download CV <Download size={18} />
    </button>
  )
}

export default DownloadCv;