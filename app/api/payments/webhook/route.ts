import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { reference, status, external_reference } = body

    const supabase = await createClient()

    // Find payment by external_reference (our payment ID)
    const { data: payment, error: paymentError } = await supabase
      .from("payments")
      .select("*")
      .eq("id", external_reference)
      .single()

    if (paymentError || !payment) {
      console.error("Payment not found:", external_reference)
      return NextResponse.json({ error: "Payment not found" }, { status: 404 })
    }

    // Update payment status based on webhook
    let newStatus = payment.status
    if (status === "SUCCESSFUL") {
      newStatus = "completed"
    } else if (status === "FAILED") {
      newStatus = "failed"
    }

    if (newStatus !== payment.status) {
      const { error: updateError } = await supabase
        .from("payments")
        .update({
          status: newStatus,
          transaction_id: reference,
        })
        .eq("id", payment.id)

      if (updateError) {
        console.error("Failed to update payment:", updateError)
        return NextResponse.json({ error: "Failed to update payment" }, { status: 500 })
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Webhook error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
