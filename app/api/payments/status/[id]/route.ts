import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { CampayAPI } from "@/lib/campay"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const supabase = await createClient()

    // Get user
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get payment record
    const { data: payment, error: paymentError } = await supabase
      .from("payments")
      .select("*")
      .eq("id", id)
      .eq("user_id", user.id)
      .single()

    if (paymentError || !payment) {
      return NextResponse.json({ error: "Payment not found" }, { status: 404 })
    }

    // Check status with Campay if transaction_id exists
    if (payment.transaction_id && payment.status === "pending") {
      const campay = new CampayAPI()
      const campayStatus = await campay.getPaymentStatus(payment.transaction_id)

      // Update payment status based on Campay response
      let newStatus = payment.status
      if (campayStatus.status === "SUCCESSFUL") {
        newStatus = "completed"
      } else if (campayStatus.status === "FAILED") {
        newStatus = "failed"
      }

      if (newStatus !== payment.status) {
        await supabase.from("payments").update({ status: newStatus }).eq("id", payment.id)
        payment.status = newStatus
      }
    }

    return NextResponse.json({
      id: payment.id,
      status: payment.status,
      amount: payment.amount,
      currency: payment.currency,
    })
  } catch (error) {
    console.error("Payment status error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
