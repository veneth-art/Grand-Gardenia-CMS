import { NextResponse, NextRequest } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    if (!supabaseAdmin) {
      return NextResponse.json(
        { error: 'Supabase not configured' },
        { status: 500 }
      );
    }

    const { id } = params;
    const body = await request.json();
    const { title, content_type, body: contentBody, status, seo_metadata } = body;

    const updateData: Record<string, unknown> = {};
    if (title !== undefined) updateData.title = title;
    if (content_type !== undefined) updateData.content_type = content_type;
    if (contentBody !== undefined) updateData.body = contentBody;
    if (status !== undefined) updateData.status = status;
    if (seo_metadata !== undefined) updateData.seo_metadata = seo_metadata;
    updateData.updated_at = new Date().toISOString();

    const { data, error } = await supabaseAdmin
      .from('content_items')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ content: data });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update content' }, { status: 500 });
  }
}
