import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export const sendViaSms = (to, body) => {
  return client.messages.create({
    body,
    from: process.env.TWILIO_PHONE,
    to
  });
};

export const sendViaWhatsApp = (to, body) => {
  return client.messages.create({
    body,
    from: `whatsapp:${process.env.TWILIO_WHATSAPP_PHONE}`,
    to: `whatsapp:${to}`
  });
};

export const sendViaCall = (to, otp) => {
  const twiml = `<Response><Say voice="alice">Your AgroConnect delivery OTP is ${otp
    .split("")
    .join(" ")}. Repeat, ${otp}.</Say></Response>`;

  return client.calls.create({
    twiml,
    to,
    from: process.env.TWILIO_PHONE
  });
};
