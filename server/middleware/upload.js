import multer from "multer";

const MAX_SIZE_MB = 2;

// Keeps the file in memory (req.file.buffer) so we can save it to MongoDB
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_SIZE_MB * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== "application/pdf") {
      return cb(new Error("Only PDF files are allowed"));
    }
    cb(null, true);
  },
});

// Wraps multer so its errors come back as nice 400 messages
export const uploadCv = (req, res, next) => {
  upload.single("cv")(req, res, (err) => {
    if (!err) return next();
    const message =
      err.code === "LIMIT_FILE_SIZE"
        ? `The CV must be smaller than ${MAX_SIZE_MB} MB`
        : err.message;
    res.status(400).json({ message });
  });
};
