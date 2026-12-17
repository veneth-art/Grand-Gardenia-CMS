import { NextResponse, NextRequest } from 'next/server';
import { createEnquiry } from '@/lib/supabase-queries';
import { supabaseAdmin } from '@/lib/supabase-admin';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, email, phone, dates, guests, roomInterest, message } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      );
    }

    const enquiry = await createEnquiry({
      name,
      email,
      phone: phone || undefined,
      dates: dates || undefined,
      guests: guests || undefined,
      roomInterest: roomInterest || undefined,
      message: message || undefined,
      status: 'New Request',
    });

    return NextResponse.json({
      success: true,
      ref: enquiry.ref,
      message: 'Booking enquiry submitted successfully',
    });
  } catch (error) {
    console.error('Booking enquiry error:', error);
    return NextResponse.json(
      { error: 'Failed to submit booking enquiry' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    if (!supabaseAdmin) {
      return NextResponse.json(
        { error: 'Supabase not configured' },
        { status: 500 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from('booking_enquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ enquiries: data || [] });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch enquiries' }, { status: 500 });
  }
}
