import { orders } from "./webhook.js"; // نجيب الأوردرات اللي وصلتنا من Webhook

export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json({
      success: true,
      total: orders.length,
      orders: orders
    });
  }

  res.status(405).json({ message: "Method Not Allowed" });
}