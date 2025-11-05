import mongoose, { Schema, Document } from "mongoose";

export interface IPayment extends Document {
    memberId: mongoose.Schema.Types.ObjectId;
    plan: string;
    amount: number;
    paymentDate: Date;
    nextDueDate: Date;
    mode: string; // Cash, Card, UPI
    status: "paid" | "unpaid";
    notes?: string;
}

const PaymentSchema: Schema = new Schema(
    {
        memberId: { type: Schema.Types.ObjectId, ref: "Member", required: true },
        plan: { type: String, required: true },
        amount: { type: Number, required: true },
        paymentDate: { type: Date, default: Date.now },
        nextDueDate: { type: Date, required: true },
        mode: { type: String },
        status: { type: String, enum: ["paid", "unpaid"], default: "paid" },
        notes: { type: String },
    },
    { timestamps: true }
);

export default mongoose.model<IPayment>("Payment", PaymentSchema);
