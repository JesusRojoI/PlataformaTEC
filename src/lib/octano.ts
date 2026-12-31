/**
 * Plugin de pagos Octano para Plataformatec
 * Flujo: signin -> card tokenizer -> sale
 */

export interface OctanoPaymentInput {
  amount: number;
  currency?: string;
  description?: string;
  orderId: string;
  card: {
    number: string;
    name: string;
    month: string;
    year: string;
    cvv: string;
  };
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    address2?: string;
    city: string;
    state: string;
    postalCode: string;
    country?: string;
    company?: string;
  };
  metadata?: {
    ip?: string;
    notes?: string;
  };
}

export interface OctanoPaymentResult {
  success: boolean;
  status: string;
  orderId?: string;
  transactionId?: string;
  reference?: string;
  authorizationNumber?: string;
  error?: 'not_configured' | 'auth_error' | 'token_error' | 'payment_error';
  details?: string;
}

const OCTANO_BASE_URL =
  (process.env.OCTANO_BASE_URL || 'https://pagos.octanopayments.com/api/v1').replace(/\/$/, '');
const OCTANO_EMAIL = process.env.OCTANO_EMAIL || '';
const OCTANO_PASSWORD = process.env.OCTANO_PASSWORD || '';
const REQUEST_TIMEOUT = 75_000;

let authToken: string | null = null;
let tokenExpiry = 0;

export function isOctanoConfigured(): boolean {
  return Boolean(OCTANO_EMAIL && OCTANO_PASSWORD);
}

async function post(
  path: string,
  body: unknown,
  token?: string
): Promise<{ response: Response; data: any; raw: string }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const response = await fetch(`${OCTANO_BASE_URL}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(body),
      cache: 'no-store',
      signal: controller.signal,
    });

    const raw = await response.text();
    let data: any = {};
    try {
      data = raw ? JSON.parse(raw) : {};
    } catch {
      data = { message: raw };
    }

    return { response, data, raw };
  } finally {
    clearTimeout(timeout);
  }
}

async function getToken(): Promise<string> {
  if (authToken && Date.now() < tokenExpiry) {
    return authToken;
  }

  const { data } = await post('/signin', {
    email: OCTANO_EMAIL,
    password: OCTANO_PASSWORD,
  });

  if (!data?.authToken) {
    throw new Error(data?.message || 'Octano authentication failed.');
  }

  const token = String(data.authToken);
  authToken = token;
  tokenExpiry = Date.now() + 14 * 60 * 1000;

  return token;
}

function normalizeMonth(month: string): string {
  return String(month || '')
    .replace(/\D/g, '')
    .padStart(2, '0')
    .slice(-2);
}

function normalizeYear(year: string): string {
  return String(year || '')
    .replace(/\D/g, '')
    .slice(-2)
    .padStart(2, '0');
}

async function tokenizeCard(
  card: OctanoPaymentInput['card'],
  token: string
): Promise<string> {
  const { response, data, raw } = await post(
    '/card/tokenizer',
    {
      cardData: {
        cardNumber: card.number.replace(/\s/g, ''),
        cardholderName: card.name,
        expirationMonth: normalizeMonth(card.month),
        expirationYear: normalizeYear(card.year),
      },
    },
    token
  );

  if (!data?.cardNumberToken) {
    const detail =
      data?.message || raw.slice(0, 200) || `HTTP ${response.status}`;
    throw new Error(`Octano card tokenization failed: ${detail}`);
  }

  return data.cardNumberToken;
}

export async function processOctanoPayment(
  input: OctanoPaymentInput
): Promise<OctanoPaymentResult> {
  if (!isOctanoConfigured()) {
    return {
      success: false,
      status: 'not_configured',
      error: 'not_configured',
      details: 'Octano credentials are not configured.',
    };
  }

  let stage: 'auth' | 'tokenize' | 'sale' = 'auth';

  try {
    const token = await getToken();

    stage = 'tokenize';
    const cardNumberToken = await tokenizeCard(input.card, token);

    stage = 'sale';
    const currencyCode =
      String(input.currency || '').toUpperCase() === 'USD' ||
      String(input.currency || '') === '840'
        ? '840'
        : '484';

    const { response, data, raw } = await post(
      '/sale',
      {
        amount: Number(input.amount),
        currency: currencyCode,
        reference: input.orderId,
        description: input.description || 'ViajeVivo booking',
        customerInformation: {
          firstName: input.customer.firstName,
          lastName: input.customer.lastName,
          email: input.customer.email,
          phone1: input.customer.phone,
          address1: input.customer.address,
          address2: input.customer.address2 || '',
          city: input.customer.city,
          state: input.customer.state,
          postalCode: input.customer.postalCode,
          country: input.customer.country || 'MX',
          company: input.customer.company || '',
          ip: input.metadata?.ip || '127.0.0.1',
        },
        cardData: {
          cardNumberToken,
          cvv: input.card.cvv,
        },
      },
      token
    );

    const approved =
      response.ok && String(data?.status || '').toUpperCase() === 'APPROVED';

    if (approved) {
      return {
        success: true,
        status: String(data.status),
        orderId: data.orderId ? String(data.orderId) : undefined,
        transactionId: data.transactionId
          ? String(data.transactionId)
          : undefined,
        reference: data.reference ? String(data.reference) : undefined,
        authorizationNumber: data.authorizationNumber
          ? String(data.authorizationNumber)
          : undefined,
      };
    }

    const isHtml = /^\s*<(!doctype|html)/i.test(raw);
    const detail =
      data?.responseMessage ||
      data?.message ||
      (!isHtml && raw ? raw.slice(0, 300) : '') ||
      `No se pudo procesar el pago (HTTP ${response.status}). Revisa los datos e inténtalo de nuevo.`;

    return {
      success: false,
      status: data?.status || `HTTP ${response.status}`,
      error: 'payment_error',
      details: detail,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unexpected Octano error.';
    const errorCode =
      stage === 'auth'
        ? 'auth_error'
        : stage === 'tokenize'
          ? 'token_error'
          : 'payment_error';

    return {
      success: false,
      status: errorCode,
      error: errorCode,
      details: message,
    };
  }
}
