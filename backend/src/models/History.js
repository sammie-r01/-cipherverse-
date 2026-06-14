import mongoose from 'mongoose';

const historySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['encode', 'decode'],
      required: [true, 'Operation type is required (encode or decode)'],
      lowercase: true,
      trim: true,
    },
    input: {
      type: String,
      required: [true, 'Input text is required'],
      trim: true,
      maxlength: [10000, 'Input text cannot exceed 10,000 characters'],
    },
    output: {
      type: String,
      required: [true, 'Output text is required'],
      trim: true,
    },
    shift: {
      type: Number,
      required: [true, 'Shift value is required'],
      min: [1, 'Shift must be at least 1'],
      max: [25, 'Shift cannot exceed 25'],
      validate: {
        validator: Number.isInteger,
        message: 'Shift must be an integer',
      },
    },
    ipAddress: {
      type: String,
      default: '',
    },
    userAgent: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
    bufferCommands: false, // Fail fast when MongoDB is not connected
    toJSON: {
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.ipAddress;
        return ret;
      },
    },
  }
);

// Index for efficient queries
historySchema.index({ createdAt: -1 });
historySchema.index({ type: 1, createdAt: -1 });

const HistoryModel = mongoose.model('History', historySchema);

export default HistoryModel;
