export const config = {
  // Gmail SMTP Configuration
  smtp: {
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: parseInt(process.env.SMTP_PORT || "587"),
    user: process.env.SMTP_USER || "nithin_si@trigent.com",
    pass: process.env.SMTP_PASS || "gaxb bfcp ubba kxwo"
  },
  
  // Tesseract Configuration
  tesseract: {
    path: process.env.TESSERACT_PATH || "C:\\Program Files\\Tesseract-OCR\\tesseract.exe",
    tessdataPath: process.env.TESSERACT_TESSDATA_PATH || "C:\\Program Files\\Tesseract-OCR\\tessdata\\"
  },
  
  // File Storage
  storage: {
    uploadDir: process.env.UPLOAD_DIR || "./uploads",
    reportsDir: process.env.REPORTS_DIR || "./reports"
  }
}
