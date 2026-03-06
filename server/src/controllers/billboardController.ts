import { Request, Response } from 'express';
import Billboard from '../models/Billboard';
import { getCurrentMonth, getPreviousMonths } from '../utils/dateUtils';

export const getCurrentBillboard = async (req: Request, res: Response) => {
    try {
        const currentBillboard = await Billboard.findOne({ month: getCurrentMonth() });
        if (!currentBillboard) {
            return res.status(404).json({ message: 'Current billboard not found' });
        }
        res.json(currentBillboard);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving current billboard', error });
    }
};

export const getPreviousBillboards = async (req: Request, res: Response) => {
    try {
        const previousBillboards = await Billboard.find({ month: { $ne: getCurrentMonth() } }).sort({ month: -1 });
        res.json(previousBillboards);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving previous billboards', error });
    }
};

export const createBillboard = async (req: Request, res: Response) => {
    try {
        const newBillboard = new Billboard(req.body);
        await newBillboard.save();
        res.status(201).json(newBillboard);
    } catch (error) {
        res.status(400).json({ message: 'Error creating billboard', error });
    }
};