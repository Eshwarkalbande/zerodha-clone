const { Schema } = require("mongoose");

const OrdersSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 50 },
  qty: { type: Number, required: true, min: 1, max: 1000000, validate: Number.isInteger },
  price: { type: Number, required: true, min: Number.EPSILON },
  mode: { type: String, required: true, enum: ["BUY", "SELL"] },
}, { timestamps: true });

module.exports = { OrdersSchema };
