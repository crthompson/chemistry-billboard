import { Winner } from '../models/Winner';
import { DrawingEntry } from '../models/DrawingEntry';

export const getWinners = async (): Promise<Winner[]> => {
    return await Winner.find().populate('drawingEntry');
};

export const selectWinner = async (drawingId: string): Promise<Winner | null> => {
    const entries = await DrawingEntry.find({ drawingId });
    if (entries.length === 0) return null;

    const randomIndex = Math.floor(Math.random() * entries.length);
    const selectedEntry = entries[randomIndex];

    const winner = new Winner({ drawingEntry: selectedEntry._id });
    await winner.save();

    return winner;
};