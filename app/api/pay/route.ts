import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { momoNumber, amount, orderId } = body;

    console.log(`Initiating REAL PayPack MoMo Push for ${momoNumber} - Amount: ${amount} RWF`);

    // 1. Authenticate with PayPack to get a secure Access Token
    const authResponse = await fetch("https://payments.paypack.rw/api/auth/agents/authorize", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        client_id: process.env.PAYPACK_CLIENT_ID,
        client_secret: process.env.PAYPACK_CLIENT_SECRET,
      }),
    });

    if (!authResponse.ok) {
      console.error("PayPack Auth Failed. Check your .env.local keys!");
      throw new Error("Payment gateway authentication failed.");
    }

    const authData = await authResponse.json();
    const accessToken = authData.access;

    // 2. Trigger the actual Mobile Money prompt on the user's phone
    const paymentResponse = await fetch("https://payments.paypack.rw/api/transactions/cashin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Authorization": `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        number: momoNumber,
        amount: amount,
        environment: "production" // <-- This forces the live MTN/Airtel network!
      }),
    });

    const paymentData = await paymentResponse.json();

    if (paymentResponse.ok) {
      return NextResponse.json({ 
        success: true, 
        message: "Payment prompt sent! Please check your phone to enter your PIN." 
      });
    } else {
      console.error("PayPack Cashin Error:", paymentData);
      return NextResponse.json({ 
        success: false, 
        error: paymentData.message || "Failed to connect to Mobile Money network." 
      }, { status: 400 });
    }

  } catch (error: any) {
    console.error("Payment API Error:", error);
    return NextResponse.json({ 
      success: false, 
      error: error.message || "Internal Server Error" 
    }, { status: 500 });
  }
}