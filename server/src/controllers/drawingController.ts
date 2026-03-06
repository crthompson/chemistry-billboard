import { Request, Response } from 'express';
import DrawingEntry from '../models/DrawingEntry';
import Winner from '../models/Winner';

// Create a new drawing entry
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

// Get previous winners
export const getPreviousWinners = async (req: Request, res: Response) => {
    try {
        const winners = await Winner.find().sort({ date: -1 });
        res.status(200).json(winners);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching winners', error });
    }
};

// Admin: Select a winner from the drawing entries
export const selectWinner = async (req: Request, res: Response) => {
    try {
        const entries = await DrawingEntry.find();
        const randomIndex = Math.floor(Math.random() * entries.length);
        const winner = entries[randomIndex];

        const newWinner = new Winner({ name: winner.name, email: winner.email });
        await newWinner.save();

        res.status(200).json({ message: 'Winner selected!', winner });
    } catch (error) {
        res.status(500).json({ message: 'Error selecting winner', error });
    }
};