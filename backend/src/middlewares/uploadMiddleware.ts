import multer from "multer";

const storage = multer.memoryStorage();

const allowedMimes = {
	images: [
    "image/jpeg", 
    "image/png",
    "image/webp",
  ],
	videos: [
		"video/mp4",
		"video/webm",
		"video/quicktime", // .mov
	],
};

const uploadImage = multer({
	storage,
	limits: {
		fileSize: 5 * 1024 * 1024, // 5 MB
	},
	fileFilter: (req, file, cb) => {
		if (allowedMimes.images.includes(file.mimetype)) {
			cb(null, true);
		} else {
			cb(new Error("Tipo de arquivo não suportado."));
		}
	},
});

const uploadVideo = multer({
	storage,
	limits: {
		fileSize: 200 * 1024 * 1024, // 200 MB
	},
	fileFilter: (req, file, cb) => {
		if (allowedMimes.videos.includes(file.mimetype)) {
			cb(null, true);
		} else {
			cb(new Error("Tipo de arquivo não suportado."));
		}
	},
});

export const uploadSingleImage = uploadImage.single("file");
export const uploadSingleVideo = uploadVideo.single("file");
