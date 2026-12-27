import { MercadoPagoConfig, Preference } from 'mercadopago';

const client = new MercadoPagoConfig({
  accessToken: process.env.MP_ACCESS_TOKEN,
});

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  try {
    const { postId, titulo, precio, email } = req.body;
    const baseUrl = `https://${req.headers.host}`;

    const preference = new Preference(client);
    const response = await preference.create({
      body: {
        items: [
          {
            id: String(postId),
            title: titulo,
            quantity: 1,
            currency_id: 'ARS',
            unit_price: Number(precio),
          },
        ],
        payer: { email: email || 'comprador@nexocreator.app' },
        metadata: {
          post_id: String(postId),
          email_comprador: email || 'anonimo',
        },
        back_urls: {
          success: `${baseUrl}/?pago=ok&post=${encodeURIComponent(postId)}`,
          failure: `${baseUrl}/?pago=error`,
          pending: `${baseUrl}/?pago=pendiente`,
        },
        auto_return: 'approved',
        notification_url: `${baseUrl}/api/webhook`,
      },
    });

    return res.status(200).json({ init_point: response.init_point });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error al crear la preferencia' });
  }
}
