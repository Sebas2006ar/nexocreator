import { MercadoPagoConfig, Payment } from 'mercadopago';
import { createClient } from '@supabase/supabase-js';

const mpClient = new MercadoPagoConfig({
  accessToken: process.env.MP_ACCESS_TOKEN,
});

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(200).send('OK');
  }

  try {
    const { type, data } = req.body;

    if (type === 'payment' && data?.id) {
      const payment = new Payment(mpClient);
      const pago = await payment.get({ id: data.id });

      if (pago.status === 'approved') {
        await supabase.from('compras').upsert(
          {
            post_id: String(pago.metadata?.post_id || 'desconocido'),
            email_comprador: pago.metadata?.email_comprador || pago.payer?.email || 'anonimo',
            mp_payment_id: String(pago.id),
            monto: Math.round(pago.transaction_amount),
            estado: pago.status,
          },
          { onConflict: 'mp_payment_id' }
        );
      }
    }

    return res.status(200).send('OK');
  } catch (error) {
    console.error('Webhook error:', error);
    return res.status(200).send('OK');
  }
}
