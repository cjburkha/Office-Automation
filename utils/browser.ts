import * as dotenv from 'dotenv';
dotenv.config();

export const config = {
  headless: process.env.HEADLESS !== 'false',
  slowMo: Number(process.env.SLOW_MO ?? 0),
};
