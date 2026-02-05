import { Request, Response, NextFunction } from "express";
import { upload } from "../helper/upload.helper";
import { MulterError } from "multer";

export const uploadReceipt = (req: Request, res: Response, next: NextFunction) => {
    upload.single("receipt")(req, res, (err: any) => {
        if (err instanceof MulterError) {
            return res.status(400).json({ message: `Upload error: ${err.message}` });
        } else if (err) {
            return res.status(400).json({ message: err.message });
        }
        next();
    });
};
