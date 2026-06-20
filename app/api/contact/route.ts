// app/api/contact/route.ts

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { fullName, email, message } = await req.json();

     const { error } = await resend.emails.send({
       from: process.env.CONTACT_FROM_EMAIL!,
       to: process.env.CONTACT_TO_EMAIL!,
       replyTo: email,
       subject: `Portfolio Contact from - ${fullName}`,
       text: `Name: ${fullName}\nEmail: ${email}\n\n${message}`,
     });
    if (error) {
      return Response.json({ error: error.message }, { status: 500 });
    }
    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error }, { status: 500 });
  }
}
