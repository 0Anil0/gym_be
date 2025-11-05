// import multer, { StorageEngine } from "multer";
// import fs from "fs";
// import path from "path";
// import { Request } from "express";

// // Configure storage
// const storage: StorageEngine = multer.diskStorage({
//   destination: (req: Request, file: any, cb: (arg0: null, arg1: string) => void) => {
//     const dir = path.join(__dirname, "../../uploads/members");
//     if (!fs.existsSync(dir)) {
//       fs.mkdirSync(dir, { recursive: true });
//     }
//     cb(null, dir);
//   },

//   filename: (req: Request, file, cb) => {
//     const uniqueName = `${Date.now()}${path.extname(file.originalname)}`;
//     cb(null, uniqueName);
//   },
// });

// // Create multer instance
// const upload = multer({ storage });

// // Export
// export default upload;


import multer from "multer";
import path from "path";
import fs from "fs";

// Ensure upload folder exists
const uploadDir = path.join(__dirname, "../uploads/members");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

export default upload;
