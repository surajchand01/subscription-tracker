import nodemailer from "nodemailer";
import { EMAIL_PASSWORD } from "./env.js";

export const accountEmail = "suraj.221326@ncit.edu.np";

export const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: accountEmail,
    pass: EMAIL_PASSWORD,
  },
});
