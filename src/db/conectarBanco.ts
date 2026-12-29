import mongoose from 'mongoose';

export async function conectarBanco(url: string): Promise<void> {
  await mongoose.connect(url, { serverSelectionTimeoutMS: 5000 });
}
