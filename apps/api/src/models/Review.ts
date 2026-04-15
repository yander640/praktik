import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IReviewDocument extends Document {
  productId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  userName: string;
  rating: number;
  comment: string;
  isApproved: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IReviewStats {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: { [key: number]: number };
}

export interface IReviewModel extends Model<IReviewDocument> {
  getStats(productId: mongoose.Types.ObjectId): Promise<IReviewStats>;
}

const reviewSchema = new Schema<IReviewDocument>(
  {
    productId: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    userName: {
      type: String,
      required: true,
      trim: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Индекс для быстрого поиска отзывов по товару
reviewSchema.index({ productId: 1, isApproved: 1 });
reviewSchema.index({ userId: 1 });

// Статический метод для получения статистики отзывов по товару
reviewSchema.statics.getStats = async function (productId: mongoose.Types.ObjectId): Promise<IReviewStats> {
  const stats = await this.aggregate([
    { $match: { productId, isApproved: true } },
    {
      $group: {
        _id: '$rating',
        count: { $sum: 1 },
      },
    },
  ]);

  const distribution: { [key: number]: number } = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let totalReviews = 0;
  let totalRating = 0;

  stats.forEach((stat: { _id: number; count: number }) => {
    distribution[stat._id] = stat.count;
    totalReviews += stat.count;
    totalRating += stat._id * stat.count;
  });

  return {
    averageRating: totalReviews > 0 ? totalRating / totalReviews : 0,
    totalReviews,
    ratingDistribution: distribution,
  };
};

export const Review = mongoose.model<IReviewDocument, IReviewModel>('Review', reviewSchema);