export type InviteType = 'regular' | 'ninong' | 'ninang';
export type InviteStage = 'landing' | 'envelope' | 'invitation';

export interface ParsedInvite {
  stage: InviteStage;
  guestName: string;
  inviteType: InviteType;
  seats: number;
}

export function buildInviteUrl(
  stage: 'envelope' | 'invitation',
  guestName: string,
  inviteType: InviteType,
  seats: number
): string {
  // Clean up guest name (strip duplicate prefix if typed, replace spaces with hyphens)
  let cleanName = guestName.trim();
  if (inviteType === 'ninong') {
    cleanName = cleanName.replace(/^ninong\s+/i, '');
  } else if (inviteType === 'ninang') {
    cleanName = cleanName.replace(/^ninang\s+/i, '');
  }

  const slugName = cleanName.replace(/\s+/g, '-');
  const rolePrefix = inviteType !== 'regular' ? inviteType : '';
  const middleSegment = `${encodeURIComponent(`${rolePrefix}${slugName}`)}-seats`;

  return `${window.location.origin}/?${stage}&${middleSegment}&${seats}`;
}

export function parseInviteSearch(search: string): ParsedInvite {
  const raw = search.replace(/^\?/, '').trim();
  if (!raw) {
    return { stage: 'landing', guestName: 'Guest', inviteType: 'regular', seats: 1 };
  }

  const parts = raw.split('&');
  const stagePart = parts[0]?.toLowerCase();
  const stage: InviteStage =
    stagePart === 'envelope' || stagePart === 'invitation' ? stagePart : 'landing';

  // Middle segment: e.g. "ninongjuan-seats", "ninangpearl-seats", or "EA-seats"
  const middleRaw = decodeURIComponent(parts[1] || '');
  const withoutSeatsSuffix = middleRaw.replace(/-seats$/i, '');

  let inviteType: InviteType = 'regular';
  let extractedName = withoutSeatsSuffix;

  if (/^ninong/i.test(withoutSeatsSuffix)) {
    inviteType = 'ninong';
    extractedName = withoutSeatsSuffix.replace(/^ninong/i, '');
  } else if (/^ninang/i.test(withoutSeatsSuffix)) {
    inviteType = 'ninang';
    extractedName = withoutSeatsSuffix.replace(/^ninang/i, '');
  }

  const guestName = extractedName.replace(/-/g, ' ').trim() || 'Guest';
  const parsedSeats = parseInt(parts[2] || '1', 10);
  const seats = !isNaN(parsedSeats) && parsedSeats > 0 ? parsedSeats : 1;

  return { stage, guestName, inviteType, seats };
}