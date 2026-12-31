import { NextResponse } from 'next/server';
import { sendContactEmail } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, message, locale } = body;

    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        { error: 'Todos los campos son obligatorios' },
        { status: 400 }
      );
    }

    const resultado = await sendContactEmail({ name, phone, email, message, locale });

    if (!resultado.success) {
      return NextResponse.json(
        { error: 'No se pudo enviar el mensaje. Inténtalo de nuevo más tarde.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: 'Correos enviados exitosamente' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error al enviar correos:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}
