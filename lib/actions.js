'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { backendFetch, verifyToken } from './backend';

export async function login(formData) {
  const token = (formData.get('token') || '').toString().trim();
  if (!token || !(await verifyToken(token))) {
    redirect('/login?error=1');
  }
  cookies().set('admin_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 12,
  });
  redirect('/tenants');
}

export async function logout() {
  cookies().delete('admin_token');
  redirect('/login');
}

// Parse the shared profile fields out of a form. JSON textareas (appConfig, features)
// are parsed leniently; invalid JSON bubbles up as an error via the redirect query.
function parseProfile(formData) {
  const str = (k) => (formData.get(k) || '').toString().trim() || undefined;
  const json = (k) => {
    const raw = (formData.get(k) || '').toString().trim();
    if (!raw) return undefined;
    return JSON.parse(raw); // throws on bad JSON — caught by caller
  };
  const runtime = {};
  if (str('baseUrl')) runtime.baseUrl = str('baseUrl');
  if (str('socketUrl')) runtime.socketUrl = str('socketUrl');
  return {
    tenantId: str('tenantId'),
    name: str('name'),
    slug: str('slug'),
    scheme: str('scheme'),
    owner: str('owner'),
    easProjectId: str('easProjectId'),
    iosBundleId: str('iosBundleId'),
    androidPackage: str('androidPackage'),
    appGroup: str('appGroup'),
    ...(Object.keys(runtime).length ? { runtime } : {}),
    features: json('features'),
    appConfig: json('appConfig'),
    // Optional: provision a real admin user for the tenant on create
    adminName: str('adminName'),
    adminEmail: str('adminEmail'),
    adminPhone: str('adminPhone'),
  };
}

export async function createTenant(formData) {
  let body;
  try {
    body = parseProfile(formData);
  } catch {
    redirect('/tenants/new?error=' + encodeURIComponent('Invalid JSON in appConfig or features'));
  }
  const res = await backendFetch('/admin/tenants', { method: 'POST', body: JSON.stringify(body) });
  if (!res.ok) {
    const e = await res.json().catch(() => ({}));
    redirect('/tenants/new?error=' + encodeURIComponent(e.error || `Failed (${res.status})`));
  }
  redirect('/tenants/' + body.tenantId);
}

export async function uploadTenantAsset(tenantId, formData) {
  const kind = (formData.get('kind') || '').toString();
  const file = formData.get('file');
  if (!file || typeof file === 'string' || file.size === 0) {
    redirect('/tenants/' + tenantId + '?error=' + encodeURIComponent('Choose an image file'));
  }
  const dataBase64 = Buffer.from(await file.arrayBuffer()).toString('base64');
  const res = await backendFetch('/admin/tenants/' + tenantId + '/asset', {
    method: 'POST',
    body: JSON.stringify({ kind, dataBase64, contentType: file.type || 'image/png' }),
  });
  if (!res.ok) {
    const e = await res.json().catch(() => ({}));
    redirect('/tenants/' + tenantId + '?error=' + encodeURIComponent(e.error || `Upload failed (${res.status})`));
  }
  redirect('/tenants/' + tenantId + '?saved=asset');
}

export async function removeTenantAsset(tenantId, formData) {
  const kind = (formData.get('kind') || '').toString();
  const res = await backendFetch('/admin/tenants/' + tenantId + '/asset/' + kind, { method: 'DELETE' });
  if (!res.ok) {
    const e = await res.json().catch(() => ({}));
    redirect('/tenants/' + tenantId + '?error=' + encodeURIComponent(e.error || `Failed (${res.status})`));
  }
  redirect('/tenants/' + tenantId + '?saved=asset');
}

export async function setTenantAdmin(tenantId, formData) {
  const mode = (formData.get('mode') || 'existing').toString();
  const body = {
    mode,
    email: (formData.get('email') || '').toString().trim(),
    name: (formData.get('name') || '').toString().trim(),
    phone: (formData.get('phone') || '').toString().trim(),
  };
  const res = await backendFetch('/admin/tenants/' + tenantId + '/admin', { method: 'POST', body: JSON.stringify(body) });
  if (!res.ok) {
    const e = await res.json().catch(() => ({}));
    redirect('/tenants/' + tenantId + '?error=' + encodeURIComponent(e.error || `Failed (${res.status})`));
  }
  redirect('/tenants/' + tenantId + '?saved=admin');
}

export async function updateTenant(tenantId, formData) {
  let body;
  try {
    body = parseProfile(formData);
  } catch {
    redirect('/tenants/' + tenantId + '?error=' + encodeURIComponent('Invalid JSON in appConfig or features'));
  }
  delete body.tenantId; // immutable
  const res = await backendFetch('/admin/tenants/' + tenantId, { method: 'PUT', body: JSON.stringify(body) });
  if (!res.ok) {
    const e = await res.json().catch(() => ({}));
    redirect('/tenants/' + tenantId + '?error=' + encodeURIComponent(e.error || `Failed (${res.status})`));
  }
  redirect('/tenants/' + tenantId + '?saved=1');
}
