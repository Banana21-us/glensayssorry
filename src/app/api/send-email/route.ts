import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error("Missing EMAIL_USER or EMAIL_PASS environment variables");
      return NextResponse.json(
        { error: "Email not configured on server" },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Dinner Invitation" <${process.env.EMAIL_USER}>`,
      to: "glenlozada0@gmail.com",
      subject: "🎉 Jodi Accepted the Dinner Invitation!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #ec4899, #f43f5e); padding: 30px; border-radius: 16px; text-align: center; color: white;">
            <h1 style="margin: 0; font-size: 28px;">🎉 Great News!</h1>
            <p style="font-size: 18px; margin-top: 16px;">${message}</p>
          </div>
          <div style="background: #fdf2f8; padding: 20px; border-radius: 12px; margin-top: 16px; text-align: center;">
            <p style="color: #be185d; font-size: 16px; margin: 0;">
              <strong>📍 K Flavors Buffet</strong><br/>
              Legarda, Baguio City
            </p>
          </div>
          <p style="text-align: center; color: #9ca3af; font-size: 12px; margin-top: 16px;">
            Sent from your dinner invitation website 💕
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json(
      { error: "Failed to send email", details: String(error) },
      { status: 500 }
    );
  }
}
