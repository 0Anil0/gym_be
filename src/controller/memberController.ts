import { Request, Response } from "express";
import MemberManagement from "../services/memberServices";


export const getAllMembers = async (req: Request, res: Response): Promise<void> => {
  try {
    // Call the method from the service
    const members = await MemberManagement.getAllMembers(req);

    res.status(200).json(members);
  } catch (err: any) {
    console.error("❌ Error:", err.message);
    res.status(500).json({ message: "Failed to fetch members" });
  }
};

export const createMember = async (req: Request, res: Response): Promise<void> => {
  try {
    // Call the method from the service
    const members = await MemberManagement.createMember(req, res);

    res.status(200)
  } catch (err: any) {
    console.error("❌ Error:", err.message);
    res.status(500).json({ message: "Failed to fetch createMember" });
  }
};
export const expiredPaymentList = async (req: Request, res: Response): Promise<void> => {
  try {
    // Call the method from the service
    const members = await MemberManagement.expiredPaymentList(req, res);

    res.status(200)
  } catch (err: any) {
    console.error("❌ Error:", err.message);
    res.status(500).json({ message: "Failed to fetch expiredPaymentList" });
  }
};
