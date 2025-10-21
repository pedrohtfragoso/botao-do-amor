// src/app/api/enviar-email/route.js

import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST() {
  try {
    const now = new Date();
    const hora = now.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
    const data = now.toLocaleDateString("pt-BR");

    await resend.emails.send({
      from: "Botão da Saudade <onboarding@resend.dev>", // Este e-mail é exigido pela Resend no plano gratuito
      to: process.env.DESTINATION_EMAIL,
      subject: "Ela sentiu sua falta 💕",
      html: `
        <div style="font-family: Arial, sans-serif; text-align: center;">
          <h2>Ela clicou no botão da saudade 🥹</h2>
          <p>Data: <b>${data}</b></p>
          <p>Hora: <b>${hora}</b></p>
        </div>
      `,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error(error); // Isso vai nos mostrar erros nos logs da Vercel
    return NextResponse.json(
      { error: "Erro ao enviar e-mail" },
      { status: 500 }
    );
  }
}
