import { NextResponse } from 'next/server';
import { addToWaitlist, initDatabase } from '@/lib/db';

let dbInitialized = false;

export async function POST(request) {
  try {
    if (!dbInitialized) {
      await initDatabase();
      dbInitialized = true;
    }

    const { email } = await request.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    }

    const result = await addToWaitlist(email.toLowerCase().trim());

    if (result.success) {
      return NextResponse.json(
        { message: 'Successfully added to waitlist', email: result.data.email },
        { status: 201 }
      );
    }

    return NextResponse.json({ error: result.error }, { status: 400 });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
