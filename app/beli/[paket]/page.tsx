"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, CreditCard, Smartphone, Building2, ArrowLeft } from "lucide-react"
import Link from "next/link"

const paketData = {
  hemat: {
    name: "Paket Hemat",
    originalPrice: 200000,
    price: 150000,
    features: ["5x Tryout SKD Premium", "Masa aktif 3 bulan", "Peringkat per sesi", "Pembahasan lengkap"],
  },
  rekomendasi: {
    name: "Paket Rekomendasi",
    originalPrice: 500000,
    price: 400000,
    features: [
      "15x Tryout SKD Premium",
      "Masa aktif 6 bulan",
      "Peringkat nasional",
      "Analisis kelemahan",
      "Konsultasi gratis",
    ],
    popular: true,
  },
  intensif: {
    name: "Paket Intensif",
    originalPrice: 1000000,
    price: 850000,
    features: [
      "30x Tryout SKD Premium",
      "5x Tryout SKB (opsional)",
      "Masa aktif 1 tahun",
      "Semua fitur premium",
      "Mentoring 1-on-1",
    ],
  },
}

export default function BeliPaketPage() {
  const params = useParams()
  const router = useRouter()
  const [paymentMethod, setPaymentMethod] = useState("transfer")
  const [isProcessing, setIsProcessing] = useState(false)

  const paketId = params.paket as string
  const paket = paketData[paketId as keyof typeof paketData]

  if (!paket) {
    return <div>Paket tidak ditemukan</div>
  }

  const handlePayment = async () => {
    setIsProcessing(true)
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      router.push("/dashboard?payment=success")
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-6">
          <Link href="/#paket" className="inline-flex items-center text-blue-600 hover:text-blue-700">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Paket
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Paket Info */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl">{paket.name}</CardTitle>
                {paket.popular && <Badge className="bg-orange-500 text-white">Paling Populer</Badge>}
              </div>
              <CardDescription>Detail paket yang akan Anda beli</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-blue-600">Rp {paket.price.toLocaleString("id-ID")}</span>
                <span className="text-lg text-gray-500 line-through">
                  Rp {paket.originalPrice.toLocaleString("id-ID")}
                </span>
              </div>

              <Separator />

              <div className="space-y-3">
                <h4 className="font-semibold">Fitur yang didapat:</h4>
                {paket.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Payment Form */}
          <Card>
            <CardHeader>
              <CardTitle>Metode Pembayaran</CardTitle>
              <CardDescription>Pilih metode pembayaran yang Anda inginkan</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="transfer" id="transfer" />
                  <Building2 className="w-5 h-5" />
                  <Label htmlFor="transfer" className="flex-1">
                    Transfer Bank
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="ewallet" id="ewallet" />
                  <Smartphone className="w-5 h-5" />
                  <Label htmlFor="ewallet" className="flex-1">
                    E-Wallet (OVO, DANA, GoPay)
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="credit" id="credit" />
                  <CreditCard className="w-5 h-5" />
                  <Label htmlFor="credit" className="flex-1">
                    Kartu Kredit/Debit
                  </Label>
                </div>
              </RadioGroup>

              {paymentMethod === "transfer" && (
                <div className="space-y-4 p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold">Transfer ke:</h4>
                  <div className="space-y-2">
                    <p>
                      <strong>Bank BCA:</strong> 1234567890
                    </p>
                    <p>
                      <strong>Bank Mandiri:</strong> 0987654321
                    </p>
                    <p>
                      <strong>a.n:</strong> PT Sobat Dinas Indonesia
                    </p>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input id="name" placeholder="Masukkan nama lengkap" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="email@example.com" />
                </div>
                <div>
                  <Label htmlFor="phone">Nomor WhatsApp</Label>
                  <Input id="phone" placeholder="+62 812-3456-7890" />
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>Rp {paket.price.toLocaleString("id-ID")}</span>
                </div>
                <div className="flex justify-between">
                  <span>Biaya Admin:</span>
                  <span>Rp 2.500</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span>Rp {(paket.price + 2500).toLocaleString("id-ID")}</span>
                </div>
              </div>

              <Button onClick={handlePayment} disabled={isProcessing} className="w-full" size="lg">
                {isProcessing ? "Memproses..." : "Bayar Sekarang"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
