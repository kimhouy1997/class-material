import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IFeedback extends Document {
    positive: string;
    negative: string;
    suggestion?: string;
    createdAt: Date;
    fullname: string;
    classTitle: string;
    schedule:string;
}

const FeedbackSchema: Schema<IFeedback> = new Schema({
    classTitle: {type: String},
    schedule: { type: String},
    positive: { type: String },
    negative: { type: String, required: true },
    suggestion: { type: String },
    createdAt: { type: Date, default: Date.now },
    fullname:{ type: String },
    
});

const Feedback: Model<IFeedback> =
    mongoose.models.Feedback || mongoose.model<IFeedback>('Feedback', FeedbackSchema);

export default Feedback;
