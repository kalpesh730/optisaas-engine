import mongoose, { Document, Schema } from 'mongoose';

export interface IFeatureLog extends Document {
  userId: string;
  featureName: string;
  metadata?: Record<string, any>;
  timestamp: Date;
}

const featureLogSchema = new Schema<IFeatureLog>({
  userId: {
    type: String,
    required: true,
    index: true,
  },
  featureName: {
    type: String,
    required: true,
  },
  metadata: {
    type: Schema.Types.Mixed,
    default: {},
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

export const FeatureLog = mongoose.model<IFeatureLog>('FeatureLog', featureLogSchema);
