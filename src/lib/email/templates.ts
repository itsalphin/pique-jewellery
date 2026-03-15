/**
 * Email templates using plain HTML strings.
 * In production, replace with React Email components for better DX.
 * Triggered from Stripe webhooks and server actions.
 */

const BRAND_COLOR = '#C9A84C'
const BG_COLOR = '#0A0A0A'
const TEXT_COLOR = '#FAF8F3'
const MUTED_COLOR = '#909090'

function baseLayout(content: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0;padding:0;background:${BG_COLOR};color:${TEXT_COLOR};font-family:Georgia,'Times New Roman',serif;">
  <div style="max-width:600px;margin:0 auto;padding:40px 24px;">
    <!-- Logo -->
    <div style="text-align:center;margin-bottom:40px;">
      <h1 style="font-size:32px;letter-spacing:0.35em;color:${TEXT_COLOR};font-weight:300;margin:0;">PIQUÉ</h1>
    </div>
    ${content}
    <!-- Footer -->
    <div style="margin-top:48px;padding-top:24px;border-top:1px solid rgba(255,255,255,0.05);text-align:center;">
      <p style="font-size:11px;color:${MUTED_COLOR};font-family:system-ui,sans-serif;letter-spacing:0.1em;text-transform:uppercase;">
        PIQUÉ — Luxury Pickleball Jewelry
      </p>
      <p style="font-size:10px;color:rgba(144,144,144,0.5);font-family:system-ui,sans-serif;margin-top:8px;">
        © ${new Date().getFullYear()} PIQUÉ. All rights reserved.
      </p>
    </div>
  </div>
</body>
</html>`
}

interface OrderConfirmationData {
  orderNumber: string
  customerName: string
  items: { name: string; metal: string; price: number; quantity: number }[]
  total: number
  shippingAddress: string
}

export function orderConfirmationEmail(data: OrderConfirmationData): { subject: string; html: string } {
  const itemsHtml = data.items
    .map(
      (item) => `
    <tr>
      <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.05);font-size:14px;color:${TEXT_COLOR};">
        ${item.name}<br/>
        <span style="font-size:11px;color:${MUTED_COLOR};font-family:system-ui,sans-serif;">${item.metal} × ${item.quantity}</span>
      </td>
      <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.05);text-align:right;font-size:14px;color:${TEXT_COLOR};">
        $${(item.price * item.quantity).toLocaleString()}
      </td>
    </tr>`
    )
    .join('')

  const html = baseLayout(`
    <h2 style="font-size:24px;font-weight:300;color:${TEXT_COLOR};margin-bottom:8px;">Order Confirmed</h2>
    <p style="font-size:13px;color:${MUTED_COLOR};font-family:system-ui,sans-serif;margin-bottom:32px;">
      Thank you, ${data.customerName}. Your order has been received and is being prepared.
    </p>
    <div style="background:rgba(255,255,255,0.03);padding:20px;margin-bottom:24px;">
      <p style="font-size:10px;color:${MUTED_COLOR};font-family:system-ui,sans-serif;letter-spacing:0.2em;text-transform:uppercase;margin-bottom:4px;">Order Number</p>
      <p style="font-size:18px;color:${BRAND_COLOR};margin:0;">${data.orderNumber}</p>
    </div>
    <table style="width:100%;border-collapse:collapse;">
      ${itemsHtml}
      <tr>
        <td style="padding:16px 0;font-size:11px;color:${MUTED_COLOR};font-family:system-ui,sans-serif;letter-spacing:0.15em;text-transform:uppercase;">Total</td>
        <td style="padding:16px 0;text-align:right;font-size:20px;color:${TEXT_COLOR};">$${data.total.toLocaleString()}</td>
      </tr>
    </table>
    <div style="margin-top:24px;padding:16px;border:1px solid rgba(201,168,76,0.2);background:rgba(201,168,76,0.03);">
      <p style="font-size:10px;color:${MUTED_COLOR};font-family:system-ui,sans-serif;letter-spacing:0.15em;text-transform:uppercase;margin-bottom:4px;">Shipping To</p>
      <p style="font-size:13px;color:${TEXT_COLOR};font-family:system-ui,sans-serif;margin:0;">${data.shippingAddress}</p>
    </div>
  `)

  return {
    subject: `Order Confirmed — ${data.orderNumber}`,
    html,
  }
}

interface ShippingUpdateData {
  orderNumber: string
  customerName: string
  trackingNumber: string
  carrier: string
  estimatedDelivery: string
}

export function shippingUpdateEmail(data: ShippingUpdateData): { subject: string; html: string } {
  const html = baseLayout(`
    <h2 style="font-size:24px;font-weight:300;color:${TEXT_COLOR};margin-bottom:8px;">Your Order Has Shipped</h2>
    <p style="font-size:13px;color:${MUTED_COLOR};font-family:system-ui,sans-serif;margin-bottom:32px;">
      ${data.customerName}, your order ${data.orderNumber} is on its way.
    </p>
    <div style="background:rgba(255,255,255,0.03);padding:20px;margin-bottom:16px;">
      <p style="font-size:10px;color:${MUTED_COLOR};font-family:system-ui,sans-serif;letter-spacing:0.2em;text-transform:uppercase;margin-bottom:4px;">Tracking Number</p>
      <p style="font-size:16px;color:${BRAND_COLOR};margin:0;">${data.trackingNumber}</p>
      <p style="font-size:11px;color:${MUTED_COLOR};font-family:system-ui,sans-serif;margin-top:4px;">${data.carrier}</p>
    </div>
    <div style="background:rgba(255,255,255,0.03);padding:20px;">
      <p style="font-size:10px;color:${MUTED_COLOR};font-family:system-ui,sans-serif;letter-spacing:0.2em;text-transform:uppercase;margin-bottom:4px;">Estimated Delivery</p>
      <p style="font-size:16px;color:${TEXT_COLOR};margin:0;">${data.estimatedDelivery}</p>
    </div>
  `)

  return {
    subject: `Your PIQUÉ Order Has Shipped — ${data.orderNumber}`,
    html,
  }
}

interface DropAlertData {
  dropName: string
  description: string
  launchDate: string
  price: number
  imageUrl: string
}

export function dropAlertEmail(data: DropAlertData): { subject: string; html: string } {
  const html = baseLayout(`
    <div style="text-align:center;margin-bottom:32px;">
      <p style="font-size:10px;color:${BRAND_COLOR};font-family:system-ui,sans-serif;letter-spacing:0.3em;text-transform:uppercase;margin-bottom:16px;">New Drop Alert</p>
      <h2 style="font-size:28px;font-weight:300;color:${TEXT_COLOR};margin-bottom:8px;">${data.dropName}</h2>
      <p style="font-size:13px;color:${MUTED_COLOR};font-family:system-ui,sans-serif;max-width:400px;margin:0 auto;">
        ${data.description}
      </p>
    </div>
    <div style="text-align:center;margin-bottom:24px;">
      <img src="${data.imageUrl}" alt="${data.dropName}" style="max-width:100%;height:auto;max-height:400px;" />
    </div>
    <div style="text-align:center;">
      <p style="font-size:20px;color:${TEXT_COLOR};margin-bottom:4px;">From $${data.price.toLocaleString()}</p>
      <p style="font-size:11px;color:${MUTED_COLOR};font-family:system-ui,sans-serif;">Launches ${data.launchDate}</p>
    </div>
  `)

  return {
    subject: `New Drop: ${data.dropName} — PIQUÉ`,
    html,
  }
}
