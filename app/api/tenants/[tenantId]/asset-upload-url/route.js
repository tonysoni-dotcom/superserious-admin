import { NextResponse } from 'next/server';
import { backendFetch } from '../../../../../lib/backend';

// Server-side proxy: get a presigned S3 upload URL for a tenant asset. Keeps the admin
// token on the server; the browser then PUTs the file directly to the returned URL.
export async function POST(req, { params }) {
  const { tenantId } = params;
  const body = await req.json().catch(() => ({}));
  const res = await backendFetch(`/admin/tenants/${tenantId}/asset-upload-url`, {
    method: 'POST',
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
