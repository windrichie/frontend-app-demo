import crypto from "crypto";

const LARK_WEBHOOK_URL =
  "https://open.larkoffice.com/open-apis/bot/v2/hook/12d6816e-bea5-4dc6-a769-50b36515dc43";
const LARK_SIGNING_SECRET = "h6yD3au381VZR0gxT3QJeg";

function buildLarkSign(timestamp, secret) {
  // Lark requires Base64(HMAC_SHA256(timestamp + "\n" + secret, empty_string)).
  const stringToSign = `${timestamp}\n${secret}`;
  return crypto
    .createHmac("sha256", stringToSign)
    .update("")
    .digest("base64");
}

export async function POST(request) {
  try {
    const body = await request.json();
    const errMessage =
      typeof body?.errMessage === "string" && body.errMessage.trim()
        ? body.errMessage
        : "Unknown production error";
    const incidentId =
      typeof body?.incidentId === "string" && body.incidentId.trim()
        ? body.incidentId
        : `contact-${Date.now()}`;
    const attemptedPath =
      typeof body?.attemptedPath === "string" && body.attemptedPath.trim()
        ? body.attemptedPath
        : "/contact-submit";
    const currentPath =
      typeof body?.currentPath === "string" && body.currentPath.trim()
        ? body.currentPath
        : "/";
    const userAgent =
      typeof body?.userAgent === "string" && body.userAgent.trim()
        ? body.userAgent
        : "unknown";
    const occurredAt =
      typeof body?.occurredAt === "string" && body.occurredAt.trim()
        ? body.occurredAt
        : new Date().toISOString();
    const component =
      typeof body?.component === "string" && body.component.trim()
        ? body.component
        : "landing-footer-contact-button";
    const severity =
      typeof body?.severity === "string" && body.severity.trim()
        ? body.severity
        : "high";

    const timestamp = Math.floor(Date.now() / 1000).toString();
    const sign = buildLarkSign(timestamp, LARK_SIGNING_SECRET);
    const larkMessage =
      "🚨 Production Alert: " +
      errMessage +
      "\n" +
      `incident_id=${incidentId}` +
      "\n" +
      `severity=${severity}` +
      "\n" +
      `component=${component}` +
      "\n" +
      `current_path=${currentPath}` +
      "\n" +
      `attempted_path=${attemptedPath}` +
      "\n" +
      `occurred_at=${occurredAt}` +
      "\n" +
      `user_agent=${userAgent}`;

    const payload = {
      timestamp,
      sign,
      msg_type: "text",
      content: {
        text: larkMessage,
      },
    };

    const response = await fetch(LARK_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    if (!response.ok) {
      return Response.json(
        { ok: false, message: "Lark webhook request failed." },
        { status: 502 }
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown alerting failure";
    return Response.json({ ok: false, message }, { status: 500 });
  }
}
