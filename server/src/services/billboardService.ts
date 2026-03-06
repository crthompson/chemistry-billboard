import { Billboard } from '../models/Billboard';
import { db } from '../config/database';

export const getCurrentBillboard = async (): Promise<Billboard | null> => {
    const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM format
    return await db.collection('billboards').findOne({ month: currentMonth });
};

export const getPreviousBillboards = async (): Promise<Billboard[]> => {
    const previousMonths = new Date();
    previousMonths.setMonth(previousMonths.getMonth() - 12); // Get billboards from the last 12 months
    return await db.collection('billboards').find({ month: { $lt: previousMonths.toISOString().slice(0, 7) } }).toArray();
};

export const createBillboard = async (billboardData: Billboard): Promise<Billboard> => {
    const result = await db.collection('billboards').insertOne(billboardData);
    return { ...billboardData, _id: result.insertedId };
};

export const updateBillboard = async (id: string, billboardData: Partial<Billboard>): Promise<Billboard | null> => {
    const result = await db.collection('billboards').findOneAndUpdate(
        { _id: id },
        { $set: billboardData },
        { returnDocument: 'after' }
    );
    return result.value;
};

export const deleteBillboard = async (id: string): Promise<boolean> => {
    const result = await db.collection('billboards').deleteOne({ _id: id });
    return result.deletedCount === 1;
};