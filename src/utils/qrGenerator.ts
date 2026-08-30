import QRCode from 'qrcode';

export async function generateBatchQRCodeDataUrl(batchCode: string, extraData?: Record<string, any>): Promise<string> {
  try {
    const payload = JSON.stringify({
      app: 'Farm2Fresh',
      batchCode,
      ts: Date.now(),
      ver: '2.0',
      ...extraData
    });
    
    return await QRCode.toDataURL(payload, {
      errorCorrectionLevel: 'M',
      margin: 1,
      width: 320,
      color: {
        dark: '#1E3A1D',
        light: '#FFFFFF'
      }
    });
  } catch (err) {
    console.error('Error generating QR Code:', err);
    return '';
  }
}
