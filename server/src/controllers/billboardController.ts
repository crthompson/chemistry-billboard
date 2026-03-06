import { Request, Response } from 'express';
import Billboard from '../models/Billboard';
import { getCurrentMonth } from '../utils/dateUtils';

export const getCurrentBillboard = async (_req: Request, res: Response) => {
  try {
    const currentMonth = getCurrentMonth();
    const currentBillboard = await Billboard.findOne({ month: currentMonth }).sort({ createdAt: -1 });

    if (!currentBillboard) {
      return res.status(404).json({ message: 'Current billboard not found' });
    }

    res.json(currentBillboard);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving current billboard', error });
  }
};

export const getPreviousBillboards = async (_req: Request, res: Response) => {
  try {
    const previousBillboards = await Billboard.find({ month: { $ne: getCurrentMonth() } }).sort({ createdAt: -1 });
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

export const updateBillboard = async (req: Request, res: Response) => {
  try {
    const updated = await Billboard.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json({ message: 'Billboard not found' });
    }
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: 'Error updating billboard', error });
  }
};

export const deleteBillboard = async (req: Request, res: Response) => {
  try {
    const deleted = await Billboard.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Billboard not found' });
    }
    res.status(200).json({ message: 'Billboard deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: 'Error deleting billboard', error });
  }
};
