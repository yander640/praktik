import mongoose, { Schema, Document } from 'mongoose';

export interface IProductDocument extends Document {
  name: string;
  description: string;
  fullDescription?: string;
  materials?: string;
  dimensions?: {
    width: number;
    height: number;
    depth: number;
    unit: 'cm' | 'mm';
  };
  weight?: number;
  features?: string[];
  careInstructions?: string;
  warranty?: string;
  price: number;
  categoryId: mongoose.Types.ObjectId;
  images: string[];
  inStock: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProductDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    fullDescription: {
      type: String,
    },
    materials: {
      type: String,
    },
    dimensions: {
      width: { type: Number },
      height: { type: Number },
      depth: { type: Number },
      unit: { type: String, enum: ['cm', 'mm'], default: 'cm' },
    },
    weight: {
      type: Number,
    },
    features: {
      type: [String],
      default: [],
    },
    careInstructions: {
      type: String,
    },
    warranty: {
      type: String,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
    images: {
      type: [String],
      default: [],
    },
    inStock: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

productSchema.index({ name: 'text', description: 'text' });
productSchema.index({ categoryId: 1 });
productSchema.index({ price: 1 });

export const Product = mongoose.model<IProductDocument>('Product', productSchema);