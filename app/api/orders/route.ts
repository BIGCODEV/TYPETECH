import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createOrder, listOrders, type Order, updateOrder } from "../../lib/orders";

const OWNER_COOKIE = "typetech_owner";
const PAYEE_CODE = "2105159";

function isOwner() {
  // Next 16+ exposes `cookies()` as async in some runtimes.
  // Use a sync fallback to keep compatibility.
  const c = cookies() as unknown as { get: (name: string) => { value: string } | undefined };
  return c.get(OWNER_COOKIE)?.value === "1";
}

export async function GET() {
  if (!isOwner()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const orders = await listOrders();
  return NextResponse.json({ orders });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      delivery: Order["delivery"];
      payerPhone?: string; // This is the customer's MoMo number!
      lines: Order["lines"];
      totalRWF: number;
    };

    if (!body.payerPhone) {
      return NextResponse.json({ error: "Mobile Money phone number is required" }, { status: 400 });
    }

    const paymentReference = `TT-${Date.now().toString().slice(-6)}`;

    // =================================================================
    // 1. SECURE MOBILE MONEY API INTEGRATION
    // =================================================================
    // This server-side code communicates with your payment gateway (e.g., PayPack or MTN MoMo)
    console.log(`Initiating MoMo Push request to: ${body.payerPhone} for ${body.totalRWF} RWF`);

    /* // UNCOMMENT AND CONFIG THIS BLOCK WHEN LIVE WITH PAYPACK / MTN:
    const paymentResponse = await fetch("https://api.paypack.rw/v1/transactions/cashin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.PAYPACK_SECRET_KEY}` // Stored safely in your .env file
      },
      body: JSON.stringify({
        phone: body.payerPhone,
        amount: body.totalRWF,
        number: paymentReference
      })
    });

    const paymentResult = await paymentResponse.json();
    if (!paymentResponse.ok) {
      throw new Error(paymentResult.message || "Failed to trigger MoMo push notification");
    }
    */

    // Simulated network confirmation flag for local testing
    const momoPushSuccessful = true; 

    if (!momoPushSuccessful) {
      return NextResponse.json({ error: "Could not contact Mobile Money network. Try again." }, { status: 502 });
    }

    // =================================================================
    // 2. RECORD THE PENDING ORDER IN DATABASE
    // =================================================================
    const order = await createOrder({
      orderId: `order_${Date.now()}`,
      payeeCode: PAYEE_CODE,
      payerPhone: body.payerPhone,
      paymentReference,
      paymentStatus: "pending", // Remains pending until the callback confirms PIN entry
      fulfillmentStatus: "new",
      totalRWF: body.totalRWF,
      lines: body.lines,
      delivery: body.delivery,
    });

    // Return both the order details and a directive letting the frontend know to expect a PIN entry
    return NextResponse.json({ 
      success: true,
      order,
      message: "Mobile Money push notification dispatched. Please enter your PIN on your mobile device."
    });

  } catch (error: any) {
    console.error("Order processing failure:", error);
    return NextResponse.json({ 
      error: error.message || "Internal transaction processing error" 
    }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  if (!isOwner()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await req.json()) as {
    orderId: string;
    paymentStatus?: Order["paymentStatus"];
    fulfillmentStatus?: Order["fulfillmentStatus"];
  };

  const updated = await updateOrder(body.orderId, {
    paymentStatus: body.paymentStatus,
    fulfillmentStatus: body.fulfillmentStatus,
  });

  if (!updated) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ order: updated });
}