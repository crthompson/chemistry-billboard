import { DrawingEntry } from '../models/DrawingEntry';
import { Winner } from '../models/Winner';

export const createDrawingEntry = async (entryData: Partial<DrawingEntry>) => {
    const entry = new DrawingEntry(entryData);
    return await entry.save();
};

export const getPreviousWinners = async () => {
    return await Winner.find().sort({ date: -1 });
};

export const selectWinner = async () => {
    const entries = await DrawingEntry.find();
    const randomIndex = Math.floor(Math.random() * entries.length);
    const winnerEntry = entries[randomIndex];

    const winner = new Winner({
        name: winnerEntry.name,
        email: winnerEntry.email,
        date: new Date(),
    });

    await winner.save();
    return winner;
};

export const getDrawingEntries = async () => {
    return await DrawingEntry.find();
};