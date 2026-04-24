import { Queue } from 'bullmq';
import redis from './redis';

export const ZALO_QUEUE_NAME = 'zalo-messages';

export const zaloQueue = new Queue(ZALO_QUEUE_NAME, {
  connection: redis,
});
