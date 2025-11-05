// import mongoose, { Schema, Document } from "mongoose";

// export interface IMember extends Document {
//   name: string;
//   mobile: string;
//   plan: string;
//   startDate: Date;
//   endDate: Date;
// }

// const MemberSchema: Schema = new Schema(
//   {
//     name: { type: String, required: true },
//     mobile: { type: String, required: true },
//     plan: { type: String, required: true },
//     startDate: { type: Date, required: true },
//     endDate: { type: Date, required: true },
//   },
//   { timestamps: true }
// );

// export default mongoose.model<IMember>("Member", MemberSchema);


import mongoose, { Schema, Document } from "mongoose";

export interface IMember extends Document {
  name: string;
  mobile: string;
  age?: number;
  gender?: string;
  height?: string;
  weight?: string;
  plan: string;
  fees?: string;
  trainer?: string;
  joiningDate?: Date;
  photo?: string; // 🔹 New field for member photo (image filename or URL)
  startDate: Date;
  endDate: Date;
}

const MemberSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    mobile: { type: String, required: true },
    age: { type: Number },
    gender: { type: String },
    height: { type: String },
    weight: { type: String },
    plan: { type: String, required: true },
    fees: { type: String },
    trainer: { type: String },
    joiningDate: { type: Date },
    photo: { type: String }, // 🔹 store file path or image URL 
  },
  { timestamps: true }
);

export default mongoose.model<IMember>("Member", MemberSchema);
