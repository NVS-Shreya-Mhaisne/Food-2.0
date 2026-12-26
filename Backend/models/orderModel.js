import mongoose from "mongoose"

const orderSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: "restaurant" },
    restaurantName: { type: String, default: "" },
    items: { type: Array, required: true },
    amount: { type: Number, required: true },
    deliveryFee: { type: Number, default: 40 },
    discount: { type: Number, default: 0 },
    address: { type: Object, required: true },
    status: { type: String, default: "Food Processing" },
    paymentMethod: { type: String, default: "COD" }, // "COD" | "Stripe" | "Online"
    payment: { type: Boolean, default: false },
    date: { type: Date, default: Date.now }
});

// ⚡ PERFORMANCE & QUERY INDEXES
orderSchema.index({ userId: 1, date: -1 });
orderSchema.index({ restaurantId: 1 });
orderSchema.index({ status: 1 });
orderSchema.index({ date: -1 });
orderSchema.index({ paymentMethod: 1 });

const orderModel = mongoose.models.order || mongoose.model("order", orderSchema);

export default orderModel;