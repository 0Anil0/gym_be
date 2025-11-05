import { Router } from "express"
import { createMember, expiredPaymentList, getAllMembers } from "../controller/memberController";
import upload from "../utils/upload";
const router = Router();



router.get("/members", getAllMembers);
router.post("/createMember", upload.single("photo"), createMember);
router.post("/expiredPaymentList", expiredPaymentList);


export default router;
