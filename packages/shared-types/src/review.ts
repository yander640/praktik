import { IUser } from './user';

// Review types
export interface IReview {
  _id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  isApproved: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IReviewCreate {
  productId: string;
  rating: number;
  comment: string;
}

export interface IReviewUpdate {
  rating?: number;
  comment?: string;
  isApproved?: boolean;
}

export interface IReviewResponse extends Omit<IReview, 'userId'> {
  user?: Pick<IUser, '_id' | 'name' | 'email'>;
}

export interface IReviewStats {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
}