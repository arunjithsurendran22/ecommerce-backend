import { Schema, model, Model } from 'mongoose';
import { ITestimonial } from './testimonial-model';

const testimonialSchema = new Schema<ITestimonial>({
    documentStatus: { type: Boolean, required: true, default: true },
    name: { type: String, default: null },
    imageUrl: { type: String, default: null },
    rating: { type: Number, default: 0 },
    review: { type: String, default: null },
    createdUser: { type: Schema.Types.ObjectId, default: null },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Schema.Types.ObjectId, default: null },
    updatedAt: { type: Date, default: Date.now },
});

// Update the `updatedAt` field before saving the document
testimonialSchema.pre<ITestimonial>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const TESTIMONIAL: Model<ITestimonial> = model<ITestimonial>('cln_testimonials', testimonialSchema);

export default TESTIMONIAL;