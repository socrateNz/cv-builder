import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { CampayAPI } from "@/lib/campay"

export async function POST(request: NextRequest) {
  try {
    const { templateId, phone } = await request.json()

    const supabase = await createClient()

    // Get user
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get template details
    const { data: template, error: templateError } = await supabase
      .from("cv_templates")
      .select("*")
      .eq("id", templateId)
      .single()

    if (templateError || !template) {
      return NextResponse.json({ error: "Template not found" }, { status: 404 })
    }

    if (!template.is_premium) {
      return NextResponse.json({ error: "Template is not premium" }, { status: 400 })
    }

    // Create payment record
    const { data: payment, error: paymentError } = await supabase
      .from("payments")
      .insert({
        user_id: user.id,
        template_id: templateId,
        amount: template.price,
        currency: "XAF",
        status: "pending",
        payment_method: "campay",
      })
      .select()
      .single()

    if (paymentError) {
      return NextResponse.json({ error: "Failed to create payment record" }, { status: 500 })
    }

    // Initiate Campay payment
    const campay = new CampayAPI()
    const campayResponse = await campay.initiatePayment({
      amount: template.price.toString(),
      currency: "XAF",
      from: phone,
      description: `Achat template CV: ${template.name}`,
      external_reference: payment.id,
    })

    // Update payment with transaction reference
    await supabase
      .from("payments")
      .update({
        transaction_id: campayResponse.reference,
      })
      .eq("id", payment.id)

    return NextResponse.json({
      paymentId: payment.id,
      reference: campayResponse.reference,
      ussdCode: campayResponse.ussd_code,
      operator: campayResponse.operator,
    })
  } catch (error) {
    console.error("Payment initiation error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
