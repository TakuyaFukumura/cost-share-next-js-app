interface DownloadFileOptions {
    fileName: string;
    content: string;
    mimeType: string;
}

export const downloadFile = ({fileName, content, mimeType}: DownloadFileOptions) => {
    const blob = new Blob([content], {type: mimeType});
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = fileName;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);

    try {
        anchor.click();
    } finally {
        anchor.remove();
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    }
};
