import { Resend } from 'resend';

const BRAND_PRIMARY = '#4f46e5';
const BRAND_ACCENT = '#0891b2';
const BRAND_INK = '#14123a';
const CONTACT_EMAIL = 'cuentanos@plataformatec.com.mx';

function getResendConfig() {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.EMAIL_FROM || CONTACT_EMAIL;
  const adminEmail = process.env.ADMIN_EMAIL;
  return { apiKey, fromEmail, adminEmail };
}

interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  message: string;
  locale?: string;
}

export async function sendContactEmail(data: ContactFormData) {
  const { name, phone, email, message, locale } = data;
  const lang = locale === 'en' ? 'en' : 'es';
  const { apiKey, fromEmail, adminEmail } = getResendConfig();

  if (!apiKey || !adminEmail) {
    return { success: false, error: 'Email no configurado' };
  }

  const resend = new Resend(apiKey);

  const emailTemplates = {
    es: {
      adminSubject: `Nuevo mensaje de contacto de ${name}`,
      adminTitle: 'Nuevo mensaje en Plataformatec',
      userSubject: `Recibimos tu consulta, ${name}`,
      userTitle: `Gracias por escribirnos, ${name}`,
      userMessage: 'Tu mensaje ya está con nuestro equipo. En breve recibirás una respuesta.',
      summaryLabel: 'Esto es lo que nos compartiste:',
      regards: 'Un cordial saludo,',
      team: 'Equipo de Plataformatec',
      labels: { name: 'Nombre', phone: 'Teléfono', email: 'Correo', message: 'Mensaje' },
    },
    en: {
      adminSubject: `New contact message from ${name}`,
      adminTitle: 'New message on Plataformatec',
      userSubject: `We received your inquiry, ${name}`,
      userTitle: `Thank you for writing to us, ${name}`,
      userMessage: 'Your message is now with our team. You will receive a reply shortly.',
      summaryLabel: 'Here is what you shared with us:',
      regards: 'Kind regards,',
      team: 'The Plataformatec Team',
      labels: { name: 'Name', phone: 'Phone', email: 'Email', message: 'Message' },
    },
  };

  const t = emailTemplates[lang];

  const adminHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: ${BRAND_PRIMARY};">${t.adminTitle}</h1>
      <p><strong>${t.labels.name}:</strong> ${name}</p>
      <p><strong>${t.labels.phone}:</strong> ${phone}</p>
      <p><strong>${t.labels.email}:</strong> ${email}</p>
      <p><strong>${t.labels.message}:</strong></p>
      <p style="background-color: #f4f5fb; padding: 15px; border-radius: 8px;">${message}</p>
    </div>
  `;

  const userHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="text-align: center; margin-bottom: 30px;">
        <h1 style="color: ${BRAND_PRIMARY};">${t.userTitle}</h1>
        <p style="font-size: 16px; color: #374151;">${t.userMessage}</p>
      </div>
      <div style="background-color: #f4f5fb; border-radius: 12px; padding: 20px;">
        <h2 style="color: ${BRAND_INK}; margin-top: 0;">${t.summaryLabel}</h2>
        <p style="background-color: #ffffff; padding: 15px; border-radius: 8px; border: 1px solid #e0e7ff;">${message}</p>
      </div>
      <p style="text-align: center; color: #6b7280; margin-top: 30px;">
        ${t.regards}<br/><strong>${t.team}</strong>
      </p>
    </div>
  `;

  try {
    await Promise.all([
      resend.emails.send({ from: fromEmail, to: adminEmail, subject: t.adminSubject, html: adminHtml }),
      resend.emails.send({ from: fromEmail, to: email, subject: t.userSubject, html: userHtml }),
    ]);
    return { success: true };
  } catch (error) {
    console.error('Error al enviar correos:', error);
    return { success: false, error };
  }
}

interface OrderConfirmationData {
  orderId: string;
  customerName: string;
  customerEmail: string;
  items: Array<{ name: string; quantity: number; price: number }>;
  subtotal: number;
  iva: number;
  descuento: number;
  descuentoPorcentaje: number;
  total: number;
  transactionId: string;
  direccion: string;
  ciudad: string;
  estado: string;
  cp: string;
  telefono: string;
  locale?: string;
  currency?: string;
  exchangeRate?: number;
}

export async function sendOrderConfirmation(data: OrderConfirmationData) {
  const lang = data.locale === 'en' ? 'en' : 'es';
  const currency = data.currency === 'USD' ? 'USD' : 'MXN';
  const exchangeRate = data.exchangeRate || 1;
  const { apiKey, fromEmail, adminEmail } = getResendConfig();

  if (!apiKey || !adminEmail) {
    return { success: false, error: 'Email no configurado' };
  }

  const resend = new Resend(apiKey);

  const emailTemplates = {
    es: {
      adminSubject: (orderId: string, customerName: string) => `🛒 Nuevo pedido: ${orderId} - ${customerName}`,
      userSubject: (orderId: string) => `✅ Confirmación de compra - ${orderId}`,
      userTitle: '¡Pago completado!',
      userThanks: (name: string) => `Gracias por tu compra, ${name}.`,
      orderDetails: 'Resumen del pedido',
      shippingAddress: 'Dirección de envío',
      products: 'Productos',
      quantity: 'Cantidad',
      subtotalLabel: 'Subtotal',
      subtotal: 'Subtotal',
      iva: 'IVA (16%)',
      discount: 'Descuento',
      total: 'Total pagado',
      exchangeRateLabel: 'Tipo de cambio utilizado',
      questions: 'Si tienes dudas sobre tu pedido, escríbenos a',
      regards: 'Un cordial saludo,',
      team: 'Equipo de Plataformatec',
      newOrder: 'Nuevo pedido recibido',
      client: 'Cliente',
      phone: 'Teléfono',
      address: 'Dirección',
      notProvided: 'No proporcionado',
    },
    en: {
      adminSubject: (orderId: string, customerName: string) => `🛒 New order: ${orderId} - ${customerName}`,
      userSubject: (orderId: string) => `✅ Purchase confirmation - ${orderId}`,
      userTitle: 'Payment Complete!',
      userThanks: (name: string) => `Thank you for your purchase, ${name}.`,
      orderDetails: 'Order Summary',
      shippingAddress: 'Shipping Address',
      products: 'Products',
      quantity: 'Quantity',
      subtotalLabel: 'Subtotal',
      subtotal: 'Subtotal',
      iva: 'VAT (16%)',
      discount: 'Discount',
      total: 'Total Paid',
      exchangeRateLabel: 'Exchange rate used',
      questions: 'If you have questions about your order, write to us at',
      regards: 'Kind regards,',
      team: 'The Plataformatec Team',
      newOrder: 'New order received',
      client: 'Client',
      phone: 'Phone',
      address: 'Address',
      notProvided: 'Not provided',
    },
  };

  const t = emailTemplates[lang];

  // Los importes se registran en MXN; en pedidos USD se convierten con la tasa de Banxico usada al pagar
  const formatMoney = (amount: number): string => {
    const converted =
      currency === 'USD' && exchangeRate > 1 ? amount / exchangeRate : amount;
    return `${converted.toLocaleString(currency === 'USD' ? 'en-US' : 'es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${currency}`;
  };

  const itemsHtml = data.items
    .map(
      (item) => `
    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${item.name}</td>
      <td style="padding: 8px; border-bottom: 1px solid #e5e7eb; text-align: center;">${item.quantity}</td>
      <td style="padding: 8px; border-bottom: 1px solid #e5e7eb; text-align: right;">${formatMoney(item.price * item.quantity)}</td>
    </tr>`
    )
    .join('');

  const adminEmailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: ${BRAND_PRIMARY};">🛒 ${t.newOrder}</h1>
      <p><strong>Order ID:</strong> ${data.orderId}</p>
      <p><strong>Transaction ID:</strong> ${data.transactionId}</p>
      <p><strong>${t.client}:</strong> ${data.customerName}</p>
      <p><strong>Email:</strong> ${data.customerEmail}</p>
      <p><strong>${t.phone}:</strong> ${data.telefono || t.notProvided}</p>
      <p><strong>${t.address}:</strong> ${data.direccion}, ${data.ciudad}, ${data.estado}, CP ${data.cp}</p>
      ${currency === 'USD' && exchangeRate > 1 ? `<p><strong>${t.exchangeRateLabel}:</strong> 1 USD = ${exchangeRate.toFixed(4)} MXN</p>` : ''}

      <h2 style="color: ${BRAND_INK};">${t.products}</h2>
      <table style="width: 100%; border-collapse: collapse;">
        <thead>
          <tr style="background-color: #f4f5fb;">
            <th style="padding: 8px; text-align: left;">${t.products}</th>
            <th style="padding: 8px; text-align: center;">${t.quantity}</th>
            <th style="padding: 8px; text-align: right;">${t.subtotalLabel}</th>
          </tr>
        </thead>
        <tbody>${itemsHtml}</tbody>
      </table>

      <div style="margin-top: 20px; text-align: right;">
        <p><strong>${t.subtotal}:</strong> ${formatMoney(data.subtotal)}</p>
        <p><strong>${t.iva}:</strong> ${formatMoney(data.iva)}</p>
        ${data.descuento > 0 ? `<p style="color: #16a34a;"><strong>${t.discount} (${data.descuentoPorcentaje}%):</strong> -${formatMoney(data.descuento)}</p>` : ''}
        <p style="font-size: 18px; color: ${BRAND_PRIMARY};"><strong>${t.total}:</strong> ${formatMoney(data.total)}</p>
      </div>
    </div>
  `;

  const userEmailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="text-align: center; margin-bottom: 30px;">
        <h1 style="color: ${BRAND_PRIMARY};">✅ ${t.userTitle}</h1>
        <p style="font-size: 18px; color: #374151;">${t.userThanks(data.customerName)}</p>
      </div>

      <div style="background-color: #f4f5fb; border-radius: 12px; padding: 20px; margin-bottom: 20px;">
        <h2 style="color: ${BRAND_INK}; margin-top: 0;">${t.orderDetails}</h2>
        <p><strong>Order ID:</strong> ${data.orderId}</p>
        <p><strong>Transaction ID:</strong> ${data.transactionId}</p>
        <p><strong>${t.shippingAddress}:</strong> ${data.direccion}, ${data.ciudad}, ${data.estado}, CP ${data.cp}</p>
        ${currency === 'USD' && exchangeRate > 1 ? `<p><strong>${t.exchangeRateLabel}:</strong> 1 USD = ${exchangeRate.toFixed(4)} MXN</p>` : ''}
      </div>

      <h2 style="color: ${BRAND_INK};">${t.products}</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <thead>
          <tr style="background-color: #f4f5fb;">
            <th style="padding: 8px; text-align: left;">${t.products}</th>
            <th style="padding: 8px; text-align: center;">${t.quantity}</th>
            <th style="padding: 8px; text-align: right;">${t.subtotalLabel}</th>
          </tr>
        </thead>
        <tbody>${itemsHtml}</tbody>
      </table>

      <div style="text-align: right; margin-bottom: 30px; padding: 20px; background-color: #f4f5fb; border-radius: 12px;">
        <p><strong>${t.subtotal}:</strong> ${formatMoney(data.subtotal)}</p>
        <p><strong>${t.iva}:</strong> ${formatMoney(data.iva)}</p>
        ${data.descuento > 0 ? `<p style="color: #16a34a;"><strong>${t.discount} (${data.descuentoPorcentaje}%):</strong> -${formatMoney(data.descuento)}</p>` : ''}
        <p style="font-size: 20px; color: ${BRAND_PRIMARY};"><strong>${t.total}:</strong> ${formatMoney(data.total)}</p>
      </div>

      <p style="text-align: center; color: #6b7280;">${t.questions} <a href="mailto:${CONTACT_EMAIL}" style="color: ${BRAND_ACCENT};">${CONTACT_EMAIL}</a></p>
      <p style="text-align: center; color: #374151; margin-top: 30px;">${t.regards}<br/><strong>${t.team}</strong></p>
    </div>
  `;

  try {
    await Promise.all([
      resend.emails.send({ from: fromEmail, to: adminEmail, subject: t.adminSubject(data.orderId, data.customerName), html: adminEmailHtml }),
      resend.emails.send({ from: fromEmail, to: data.customerEmail, subject: t.userSubject(data.orderId), html: userEmailHtml }),
    ]);
    return { success: true };
  } catch (error) {
    console.error('Error al enviar correos de confirmación:', error);
    return { success: false, error };
  }
}
