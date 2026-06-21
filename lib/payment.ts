export type PaymentRequest = {
  name: string;
  email: string;
  address: string;
  total: number;
};

export type PaymentResponse = {
  status: "approved" | "declined";
  reference: string;
  message: string;
};

export async function simulatePaymentGateway(request: PaymentRequest): Promise<PaymentResponse> {
  await new Promise((resolve) => setTimeout(resolve, 600));

  if (!request.email.includes("@") || request.total <= 0) {
    return {
      status: "declined",
      reference: "BBR-DECLINED",
      message: "Data pembayaran belum lengkap."
    };
  }

  return {
    status: "approved",
    reference: `BBR-${Math.floor(100000 + Math.random() * 900000)}`,
    message: "Pembayaran simulasi berhasil. Pesanan masuk ke antrean produksi."
  };
}

