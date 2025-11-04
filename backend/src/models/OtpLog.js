import mongoose from 'mongoose';
const otpLogSchema = new mongoose.Schema({
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
  phone: String,
  channel: { type: String, enum: ['sms','whatsapp','call'] },
  otpHash: String,
  action: { type: String, enum: ['generated','resent','verified','failed_verify'] },
  meta: Object,
  createdAt: { type: Date, default: Date.now }
});
export default mongoose.model('OtpLog', otpLogSchema);
