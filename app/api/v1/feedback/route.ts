import { NextRequest, NextResponse } from 'next/server';
import connectToDB from '@/lib/mongodb';
import Feedback, { IFeedback } from '@/lib/models/Feedback';

export async function POST(req: NextRequest) {
    try {
        await connectToDB(); // singleton connection

        const data = await req.json();

        if (!data.classTitle || !data.negative || !data.schedule) {
            return NextResponse.json({ error: 'Required fields missing' }, { status: 400 });
        }

        const feedback: IFeedback = await Feedback.create({
            classTitle: data.classTitle,
            schedule: data.schedule,
            positive: data.positive,
            negative: data.negative,
            suggestion: data.suggestion,
            fullname: data.fullname
        });

        return NextResponse.json({ message: 'Feedback received!', feedback });
    } catch (err: any) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
export async function GET(request: Request) {
    try {
        await connectToDB(); // singleton connection

        // --- Parse pagination params ---
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get('page') || '1', 10);
        const limit = parseInt(searchParams.get('limit') || '10', 10);
        const skip = (page - 1) * limit;

        // --- Get total count for pagination metadata ---
        const total = await Feedback.countDocuments();

        // --- Fetch paginated data ---
        const feedbacks: IFeedback[] = await Feedback.find()
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        // --- Build pagination response ---
        const totalPages = Math.ceil(total / limit);

        return NextResponse.json({
            page,
            limit,
            total,
            totalPages,
            feedbacks,
        });
    } catch (err: any) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}

