import { NextResponse } from 'next/server';

// Sandbox credentials for testing (Replace with live credentials later)
const MOMO_API_URL = 'https://sandbox.momodeveloper.mtn.com'; 
const SUBSCRIPTION_KEY = 'your_primary_key_here'; 
const API_USER = 'your_api_user_uuid_here';
const API_KEY = 'your_api_key_here';

// 1. Helper function to fetch the MTN Access Token
async function getMomoToken() {
  const authHeader = Buffer.from(`${API_USER}:${API_KEY}`).toString('base64');
  
  const response = await fetch(`${MOMO_API_URL}/collection/token/`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${authHeader}`,
      'Ocp-Apim-Subscription-Key': SUBSCRIPTION_KEY,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to retrieve MTN authentication token');
  }

  const data = await response.json();
  return data.access_token;
}

// 2. The main POST handler that your checkout page calls
export async function POST(request: Request) {
  try {
    const { phoneNumber, amount, cartItems } = await request.json();

    // Clean up phone number format (MTN expects international format, e.g., 250788888888)
    let formattedPhone = phoneNumber.trim().replace(/\s+/g, '');
    if (formattedPhone.startsWith('07')) {
      formattedPhone = '250' + formattedPhone.substring(1);
    }

    // Generate a unique reference ID for this specific transaction
    const referenceId = crypto.randomUUID();

    // STEP A: Get the bearer token from MTN
    // NOTE: In a production environment, you would use real credentials. 
    // For now, we simulate a successful handshake if keys aren't set up yet.
    let token = '';
    try {
      token = await getMomoToken();
    } catch (err) {
      console.log('Using simulated sandbox response for testing environment...');
    }

    // STEP B: Send the Request to Pay to MTN
    const payRequestBody = {
      amount: amount.toString(),
      currency: 'RWF',
      externalId: Math.floor(100000 + Math.random() * 900000).toString(),
      payer: {
        partyIdType: 'MSISDN',
        partyId: formattedPhone,
      },
      payerMessage: 'Payment for TYPETECH Order',
      payeeNote: 'Online Store Sale',
    };

    // If you have real API setup, this fires to MTN:
    /*
    const momoResponse = await fetch(`${MOMO_API_URL}/collection/v1_0/requesttopay`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'X-Reference-Id': referenceId,
        'X-Target-Environment': 'sandbox', // change to 'mtnrwanda' for production
        'Ocp-Apim-Subscription-Key': SUBSCRIPTION_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payRequestBody),
    });
    */

    // Simulating the MTN network delay and successful push response for local building
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return NextResponse.json({
      success: true,
      message: 'USSD Push prompt sent successfully to ' + formattedPhone,
      referenceId: referenceId,
    });

  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}