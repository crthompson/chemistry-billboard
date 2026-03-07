import { Request, Response } from 'express';
import DrawingEntry from '../models/DrawingEntry';
import Winner from '../models/Winner';

export const enterDrawing = async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;
    const newEntry = new DrawingEntry({ name, email });
    await newEntry.save();
    res.status(201).json({ message: 'Entry successfully submitted!' });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting entry', error });
  }
};

export const getDrawingEntries = async (_req: Request, res: Response) => {
  try {
    const entries = await DrawingEntry.find().sort({ submittedAt: -1 });
    res.status(200).json(entries);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching drawing entries', error });
  }
};

export const deleteDrawingEntry = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await DrawingEntry.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: 'Drawing entry not found' });
    }

    res.status(200).json({ message: 'Drawing entry deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting drawing entry', error });
  }
};

export const getPreviousWinners = async (_req: Request, res: Response) => {
  try {
    const winners = await Winner.find().sort({ dateWon: -1 });
    res.status(200).json(winners);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching winners', error });
  }
};

export const selectWinner = async (_req: Request, res: Response) => {
  try {
    const entries = await DrawingEntry.find();
    if (!entries.length) {
      return res.status(404).json({ message: 'No entries found' });
    }

    const randomIndex = Math.floor(Math.random() * entries.length);
    const winnerEntry = entries[randomIndex] as any;

    const newWinner = new Winner({
      name: winnerEntry.name,
      email: winnerEntry.email,
      drawingEntryId: winnerEntry._id,
      prize: 'Chemistry Billboard Prize',
    });

    await newWinner.save();

    res.status(200).json({ message: 'Winner selected!', winner: newWinner });
  } catch (error) {
    res.status(500).json({ message: 'Error selecting winner', error });
  }
};
