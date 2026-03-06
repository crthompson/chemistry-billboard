import { Schema, model } from 'mongoose';

const drawingEntrySchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    match: /.+\@.+\..+/,
  },
  submittedAt: {
    type: Date,
    default: Date.now,
  },
});

const DrawingEntry = model('DrawingEntry', drawingEntrySchema);

export default DrawingEntry;