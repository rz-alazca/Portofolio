import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Data formulir tidak valid. Periksa kembali isian Anda.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = parsed.data;

    // Hook integrasi layanan email (mis. Resend / Nodemailer) dapat ditambahkan di sini
    // menggunakan environment variable seperti process.env.RESEND_API_KEY.
    console.info("[Contact Submission]", {
      name,
      email,
      subject,
      messageLength: message.length,
    });

    return NextResponse.json(
      {
        message: `Terima kasih, ${name}. Pesan Anda mengenai "${subject}" telah diterima.`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }
}
