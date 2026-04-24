import { db } from '@/lib/db';
import { Property } from '@prisma/client';

export const recommendProperties = async (preferences: any) => {
  if (!preferences || Object.keys(preferences).length === 0) return [];

  // Fetch all available properties to score in-memory
  // For production with thousands of records, we would translate this to raw SQL with scoring.
  const properties = await db.property.findMany({
    where: { status: 'AVAILABLE' }
  });

  const scoredProperties = properties.map(property => {
    let score = 0;

    // Price_Match * 0.4
    if (preferences.maxPrice) {
      const price = Number(property.price);
      if (price <= preferences.maxPrice) {
        score += 0.4; // Exact or below budget
      } else if (price <= preferences.maxPrice * 1.2) {
        score += 0.2; // Slightly above budget (20%)
      }
    }

    // Location_Match * 0.3
    if (preferences.location && property.address.toLowerCase().includes(preferences.location.toLowerCase())) {
      score += 0.3;
    }

    // Type_Match * 0.2
    if (preferences.type === property.type) {
      score += 0.2;
    }

    // Recency_Match * 0.1
    const hoursSinceCreated = (new Date().getTime() - property.createdAt.getTime()) / (1000 * 60 * 60);
    if (hoursSinceCreated < 24) {
      score += 0.1; // New within a day
    } else if (hoursSinceCreated < 72) {
      score += 0.05; // New within 3 days
    }

    return { ...property, _score: score };
  });

  // Sort by score descending and take top 3
  const topRecommendations = scoredProperties
    .filter(p => p._score > 0) // only what matched something
    .sort((a, b) => b._score - a._score)
    .slice(0, 3);

  return topRecommendations;
};
