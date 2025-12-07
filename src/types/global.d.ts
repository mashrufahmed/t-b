import { FilterQuery, SortOrder } from 'mongoose';
import type { ICamp } from '../models/camp.model.ts';

declare global {
  type CampFilterQuery = FilterQuery<ICamp> & {
    $or?: Array<{ [K in keyof ICamp]?: RegExp }>;
  };

  type CampSort = {
    [K in keyof ICamp]?: SortOrder;
  };
}
export {};
