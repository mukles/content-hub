import fetch from "node-fetch";

export const revalidateWebhook = async (
  event: string,
  tag: string,
  id: string
) => {
  try {
    const res = await fetch(
      `http://localhost:3000/api/revalidate?secret=${process.env.YOUR_SECRET}`,
      {
        method: "POST",
        headers: {
          "x-content-event": event,
          "x-content-tag": tag,
          "x-content-id": id,
        },
      }
    );
    const data = await res.text();
    console.log("Webhook success:", data);
  } catch (error) {
    console.error("Webhook error:", error);
  }
};
