import { NextResponse, NextRequest } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export async function GET(request: NextRequest) {
  try {
    if (!supabaseAdmin) {
      return NextResponse.json(
        { error: 'Supabase not configured' },
        { status: 500 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from('media_assets')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ media: data || [] });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch media' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!supabaseAdmin) {
      return NextResponse.json(
        { error: 'Supabase not configured' },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { file_name, file_type, file_size, storage_path, alt_text, caption, uploaded_by } = body;

    if (!file_name || !file_type || !storage_path) {
      return NextResponse.json(
        { error: 'file_name, file_type, and storage_path are required' },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from('media_assets')
      .insert([{
        file_name,
        file_type,
        file_size,
        storage_path,
        alt_text,
        caption,
        uploaded_by,
      }])
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ media: data });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to upload media' }, { status: 500 });
  }
}
