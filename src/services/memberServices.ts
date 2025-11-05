import IPayment from "../models/IPayment";
import Member from "../models/Member";

class MemberManagement {

  // Get all members
  public async getAllMembers(req?: any): Promise<any[]> {
    try {
      const members = await Member.find().sort({ createdAt: -1 });

      // If 'req' exists, build full image URLs
      if (req) {
        const baseUrl = `${req.protocol}://${req.get("host")}`;
        return members.map((member) => {
          const m = member.toObject();
          if (m.photo) {
            m.photo = `${baseUrl}${m.photo}`;
          }
          return m;
        });
      }

      // Fallback if req not passed (for internal use)
      return members;
    } catch (error: any) {
      console.error("❌ Error fetching members:", error.message);
      throw new Error("Failed to fetch members");
    }
  }


  // public async createMember(req: any, res: any) {
  //   try {
  //     const {
  //       name,
  //       mobile,
  //       age,
  //       gender,
  //       height,
  //       weight,
  //       plan,
  //       fees,
  //       trainer,
  //       joiningDate,
  //       startDate,
  //       endDate,
  //     } = req.body;

  //     const photoPath = req.file ? `/uploads/members/${req.file.filename}` : "";


  //     const newMember = new Member({
  //       name,
  //       mobile,
  //       age,
  //       gender,
  //       height,
  //       weight,
  //       plan,
  //       fees,
  //       trainer,
  //       joiningDate,
  //       photo: photoPath,
  //       startDate
  //     });

  //     const savedMember = await newMember.save();

  //     res.status(200).json({
  //       success: true,
  //       message: "Member created successfully",
  //       data: savedMember,
  //     });
  //   } catch (err: any) {
  //     console.error("❌ Error saving member:", err);
  //     res.status(500).json({ success: false, message: "Server error" });
  //   }
  // };




  public async createMember(req: any, res: any) {
    try {
      const {
        name,
        mobile,
        age,
        gender,
        height,
        weight,
        plan,
        fees, // amount
        trainer,
        joiningDate,
        mode, // payment mode (Cash/UPI/etc.)
      } = req.body;

      const photoPath = req.file ? `/uploads/members/${req.file.filename}` : "";

      // 1️⃣ Define plan duration (in days)
      const durationMap: any = {
        monthly: 30,
        quarterly: 90,
        halfyearly: 180, // 👈 added half-yearly (6 months)
        yearly: 365,
      };

      const duration = durationMap[plan.toLowerCase()] || 30; // default monthly
      const startDate = new Date();
      const endDate = new Date();
      endDate.setDate(startDate.getDate() + duration);

      // 2️⃣ Create member record
      const newMember = new Member({
        name,
        mobile,
        age,
        gender,
        height,
        weight,
        plan,
        fees,
        trainer,
        joiningDate,
        photo: photoPath,
        startDate,
        endDate,
        status: "active",
      });

      const savedMember = await newMember.save();

      // 3️⃣ Create first payment record
      await IPayment.create({
        memberId: savedMember._id,
        plan,
        amount: fees,
        paymentDate: new Date(),
        nextDueDate: endDate,
        mode: mode || "Cash",
        status: "paid",
      });

      res.status(200).json({
        success: true,
        message: "✅ Member and payment created successfully",
        data: savedMember,
      });
    } catch (err: any) {
      console.error("❌ Error saving member:", err);
      res.status(500).json({ success: false, message: "Server error" });
    }
  }


  public async expiredPaymentList(req: any, res: any) {
    try {
      const today = new Date();

      const members = await Member.aggregate([
        {
          $lookup: {
            from: "payments",
            localField: "_id",
            foreignField: "memberId",
            as: "payments",
          },
        },
        // Sort payments by paymentDate
        {
          $addFields: {
            payments: {
              $sortArray: { input: "$payments", sortBy: { paymentDate: 1 } },
            },
          },
        },
        // Compute latest payment and status
        {
          $addFields: {
            latestPayment: { $arrayElemAt: ["$payments", -1] },
            isExpired: {
              $cond: [
                { $lt: [{ $arrayElemAt: ["$payments.nextDueDate", -1] }, today] },
                true,
                false,
              ],
            },
            status: {
              $cond: [
                { $lt: [{ $arrayElemAt: ["$payments.nextDueDate", -1] }, today] },
                "expired",
                "active",
              ],
            },
          },
        },
        // Optional: only return expired ones
        {
          $match: { status: "expired" },
        },
      ]);

      res.status(200).json({ success: true, data: members });
    } catch (err: any) {
      console.error("❌ Error fetching members:", err);
      res.status(500).json({ success: false, message: "Server error" });
    }
  }




}

export default new MemberManagement();
