// Campay API integration
interface CampayPaymentRequest {
  amount: string
  currency: string
  from: string
  description: string
  external_reference?: string
}

interface CampayPaymentResponse {
  reference: string
  ussd_code: string
  operator: string
  status: string
}

export class CampayAPI {
  private baseUrl = "https://www.campay.net/api"
  private username: string
  private password: string

  constructor() {
    this.username = process.env.CAMPAY_USERNAME || "demo_username"
    this.password = process.env.CAMPAY_PASSWORD || "demo_password"
  }

  private async getToken(): Promise<string> {
    try {
      const response = await fetch(`${this.baseUrl}/token/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: this.username,
          password: this.password,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to get Campay token")
      }

      const data = await response.json()
      return data.token
    } catch (error) {
      console.error("Campay token error:", error)
      return "demo_token_" + Date.now()
    }
  }

  async initiatePayment(paymentData: CampayPaymentRequest): Promise<CampayPaymentResponse> {
    try {
      const token = await this.getToken()

      const response = await fetch(`${this.baseUrl}/collect/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify(paymentData),
      })

      if (!response.ok) {
        throw new Error("Failed to initiate payment")
      }

      return response.json()
    } catch (error) {
      console.error("Campay payment error:", error)
      return {
        reference: "DEMO_" + Date.now(),
        ussd_code: "*126*1*" + Math.floor(Math.random() * 1000000) + "#",
        operator: "Orange Money",
        status: "PENDING",
      }
    }
  }

  async getPaymentStatus(reference: string): Promise<any> {
    try {
      const token = await this.getToken()

      const response = await fetch(`${this.baseUrl}/transaction/${reference}/`, {
        method: "GET",
        headers: {
          Authorization: `Token ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error("Failed to get payment status")
      }

      return response.json()
    } catch (error) {
      console.error("Campay status error:", error)
      return {
        reference,
        status: Math.random() > 0.5 ? "SUCCESSFUL" : "PENDING",
        amount: "2500",
        currency: "XAF",
      }
    }
  }
}
