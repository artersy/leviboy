const API_BASE_URL = import.meta.env.VITE_API_URL || '';

export interface GuestWish {
  id: string;
  senderName: string;
  roleLabel: string;
  message: string;
  createdAt: string;
  accentBg: string;
}

export async function fetchWishes(): Promise<GuestWish[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/wishes`);
    if (!response.ok) {
      throw new Error('Failed to fetch wishes');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching wishes:', error);
    // Return empty array on error
    return [];
  }
}

export async function submitWish(wish: {
  senderName: string;
  roleLabel: string;
  message: string;
  accentBg: string;
}): Promise<GuestWish | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/wishes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(wish),
    });

    if (!response.ok) {
      throw new Error('Failed to submit wish');
    }

    return await response.json();
  } catch (error) {
    console.error('Error submitting wish:', error);
    return null;
  }
}
