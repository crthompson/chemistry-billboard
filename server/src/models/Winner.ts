import { Schema, model } from 'mongoose';

const winnerSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    drawingEntryId: {
        type: Schema.Types.ObjectId,
        ref: 'DrawingEntry',
        required: true,
    },
    prize: {
        type: String,
        required: true,
    },
    dateWon: {
        type: Date,
        default: Date.now,
    },
});

const Winner = model('Winner', winnerSchema);

export default Winner;