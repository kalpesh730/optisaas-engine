import { Request, Response } from 'express';
import { FeatureLog } from '../models/FeatureLog';
import { generateExecutiveInsight } from '../utils/aiReporter';

export const getLayoutStrategy = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;

    if (!userId) {
      res.status(400).json({ error: 'userId is required' });
      return;
    }

    // 1. Aggregation Logic
    const aggregationResult = await FeatureLog.aggregate([
      { $match: { userId } },
      { $group: { _id: "$featureName", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Format for easier consumption
    const aggregatedData = aggregationResult.map(item => ({
      featureName: item._id,
      usageCount: item.count
    }));

    // Extract ordered features for the layout strategy
    const recommendedLayout = aggregatedData.map(item => item.featureName);

    // 2. AI Utility Call
    const executiveReport = await generateExecutiveInsight(aggregatedData);

    // 3. Return Combined JSON
    res.json({
      recommendedLayout,
      executiveReport
    });

  } catch (error) {
    console.error('Error generating layout strategy:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
