let orders = []; // هنا هنخزن أي أوردر جديد مؤقتًا

export default async function handler(req, res) {

  // Shopify Webhook يبعت POST
  if (req.method === "POST") {

    try {
      // Shopify يبعت JSON، في Vercel محتاج نعمل await req.json()
      const data = await req.json();

      // خزن الأوردر الجديد في Array
      orders.push(data);

      console.log("New Order received:", data.id);

      // رجع response 200
      return res.status(200).send("Webhook received!");

    } catch (error) {
      console.error(error);
      return res.status(400).json({ message: "Invalid JSON" });
    }
  }

  // لو أي Method تانية اتبعت
  return res.status(405).json({ message: "Method Not Allowed" });
}

// لو حابب تستخدم الـ GET داخل نفس الملف لعرض الأوردرات
export { orders };