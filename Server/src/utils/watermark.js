import { PDFDocument } from 'pdf-lib';
import fs from 'fs';

export const applyWatermark = async (inputPath, outputPath, watermarkPath) => {
    const existingPdfBytes = fs.readFileSync(inputPath);
    const pngImageBytes = fs.readFileSync(watermarkPath);
    
    const pdfDoc = await PDFDocument.load(existingPdfBytes);
    const pngImage = await pdfDoc.embedPng(pngImageBytes);
    
    const pages = pdfDoc.getPages();
    
    pages.forEach((page) => {
        const { width: pageWidth, height: pageHeight } = page.getSize();
        
        // Kalkulasi ukuran agar 40% dari lebar halaman
        const desiredWidth = pageWidth * 0.4;
        const scaleFactor = desiredWidth / pngImage.width;
        const pngDims = pngImage.scale(scaleFactor);
        
        // Menempatkan tepat di tengah
        page.drawImage(pngImage, {
            x: (pageWidth / 2) - (pngDims.width / 2),
            y: (pageHeight / 2) - (pngDims.height / 2),
            width: pngDims.width,
            height: pngDims.height,
            opacity: 0.15,
            // rotate dihapus agar tidak miring
        });
    });

    const pdfBytes = await pdfDoc.save();
    fs.writeFileSync(outputPath, pdfBytes);
};