interface KitSubscriber {
  email_address: string;
  first_name?: string;
  state?: 'active' | 'inactive' | 'bounced' | 'cancelled' | 'complained';
  fields?: Record<string, string>;
}

interface KitResponse {
  subscriber: {
    id: number;
    first_name: string | null;
    email_address: string;
    state: string;
    created_at: string;
    fields: Record<string, unknown>;
  };
}

interface KitError {
  errors: string[];
}

/**
 * Subscribe a user to Kit newsletter
 * @param subscriber - Subscriber data
 * @returns Promise with subscriber data or throws error
 */
async function subscribeToKit(subscriber: KitSubscriber): Promise<KitResponse> {
  const apiKey = process.env.KIT_API_KEY;

  if (!apiKey) {
    throw new Error('KIT_API_KEY environment variable is not set');
  }

  try {
    const response = await fetch('https://api.kit.com/v4/subscribers', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-Kit-API-Key': apiKey,
      },
      body: JSON.stringify({
        email_address: subscriber.email_address,
        first_name: subscriber.first_name || null,
        state: subscriber.state || 'active',
        fields: subscriber.fields || {},
      }),
    });

    if (!response.ok) {
      const errorData: KitError = await response.json();
      throw new Error(
        `Kit API error (${response.status}): ${errorData.errors?.join(', ') || 'Unknown error'}`
      );
    }

    const data: KitResponse = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to subscribe to Kit: ${error.message}`);
    }
    throw new Error('Failed to subscribe to Kit: Unknown error');
  }
}

/**
 * Safely subscribe a user (won't throw on errors, returns success boolean)
 * @param subscriber - Subscriber data
 * @returns Promise with success status and optional data/error
 */
export async function safeSubscribeToKit(subscriber: KitSubscriber): Promise<{
  success: boolean;
  data?: KitResponse;
  error?: string;
}> {
  try {
    const data = await subscribeToKit(subscriber);
    return { success: true, data };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error';
    console.error('Kit subscription failed:', errorMessage);
    return { success: false, error: errorMessage };
  }
}
