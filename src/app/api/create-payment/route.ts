import { NextResponse } from 'next/server';
import { processOctanoPayment } from '@/lib/octano';
import { sendOrderConfirmation } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      amount,
      orderId,
      firstName,
      lastName,
      customerName,
      customerEmail,
      cardData,
      shippingData,
      indicaciones,
      items,
      descuentoAplicado,
      descuentoPorcentaje,
      locale,
      currency,
      exchangeRate,
    } = body;

    const [expMonth, expYear] = String(cardData?.fechaExpiracion || '').split('/');
    const nombreCompleto = String(customerName || '').trim();
    const nombres =
      firstName?.trim() || nombreCompleto.split(' ')[0] || 'Cliente';
    const apellidos =
      lastName?.trim() ||
      nombreCompleto.split(' ').slice(1).join(' ') ||
      'Plataformatec';

    const forwardedFor = request.headers.get('x-forwarded-for');
    const ip = forwardedFor?.split(',')[0]?.trim() || '127.0.0.1';

    console.log('💳 [PAGO] Iniciando proceso para orden:', orderId);

    const resultado = await processOctanoPayment({
      amount: Math.round(Number(amount) * 100) / 100,
      currency: currency || 'MXN',
      description: `Compra en Plataformatec - ${orderId}`,
      orderId,
      card: {
        number: cardData.numeroTarjeta,
        name: cardData.nombreTarjeta,
        month: expMonth,
        year: expYear,
        cvv: cardData.cvv,
      },
      customer: {
        firstName: nombres,
        lastName: apellidos,
        email: customerEmail,
        phone: shippingData?.telefono || '',
        address: shippingData?.direccion || '',
        city: shippingData?.ciudad || '',
        state: shippingData?.estado || '',
        postalCode: shippingData?.cp || '',
        country: shippingData?.country || 'MX',
      },
      metadata: {
        ip,
        notes: indicaciones || '',
      },
    });

    console.log(
      '💰 Resultado del pago:',
      resultado.success ? 'APROBADO' : `RECHAZADO (${resultado.error || resultado.status})`
    );

    const transactionId =
      resultado.transactionId || `TXN-${Date.now().toString(36).toUpperCase()}`;

    if (resultado.success) {
      const subtotal = items.reduce(
        (acc: number, item: { price: number; quantity: number }) =>
          acc + item.price * item.quantity,
        0
      );
      const iva = subtotal * 0.16;
      const descuento = (subtotal * (descuentoPorcentaje || 0)) / 100;
      const total = subtotal + iva - descuento;

      try {
        await sendOrderConfirmation({
          orderId,
          customerName,
          customerEmail,
          items,
          subtotal,
          iva,
          descuento,
          descuentoPorcentaje: descuentoPorcentaje || 0,
          total,
          transactionId,
          direccion: shippingData?.direccion || '',
          ciudad: shippingData?.ciudad || '',
          estado: shippingData?.estado || '',
          cp: shippingData?.cp || '',
          telefono: shippingData?.telefono || '',
          locale: locale || 'es',
          currency: currency || 'MXN',
          exchangeRate: exchangeRate || 1,
        });
        console.log('📧 Emails de confirmación enviados');
      } catch (emailError) {
        console.error('⚠️ Error enviando emails:', emailError);
      }
    }

    if (!resultado.success) {
      return NextResponse.json({
        success: false,
        error:
          resultado.details ||
          (locale === 'en'
            ? 'Payment could not be processed.'
            : 'No se pudo procesar el pago.'),
        data: {
          orderId,
          status: resultado.status,
          code: resultado.error,
        },
      });
    }

    return NextResponse.json({
      success: true,
      data: {
        orderId,
        transactionId,
        reference: resultado.reference,
        authorizationNumber: resultado.authorizationNumber,
        status: resultado.status,
        last4: String(cardData?.numeroTarjeta || '').slice(-4),
        currency,
        exchangeRate,
      },
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Error interno del servidor';
    console.error('❌ [PAGO] Error:', message);
    return NextResponse.json(
      { success: false, error: message || 'Error interno del servidor' },
      { status: 500 }
    );
  }
}
