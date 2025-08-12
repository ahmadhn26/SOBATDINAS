"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Eye, TrendingUp } from "lucide-react"
import Link from "next/link"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine } from "recharts"

// Sample data for progress chart
const progressData = [
  { name: "Tryout #1", userScore: 380, nationalAvg: 395 },
  { name: "Tryout #2", userScore: 420, nationalAvg: 405 },
  { name: "Tryout #3", userScore: 470, nationalAvg: 410 },
  { name: "Tryout #4", userScore: 445, nationalAvg: 415 },
  { name: "Tryout #5", userScore: 465, nationalAvg: 420 },
]

// Sample tryout history data
const tryoutHistory = [
  {
    id: 1,
    name: "Tryout SKD #1",
    date: "2024-12-01",
    tiu: 95,
    twk: 85,
    tkp: 200,
    total: 380,
    status: "Tidak Lulus",
    passingGrade: 311,
  },
  {
    id: 2,
    name: "Tryout SKD #2",
    date: "2024-12-05",
    tiu: 110,
    twk: 90,
    tkp: 220,
    total: 420,
    status: "Lulus",
    passingGrade: 311,
  },
  {
    id: 3,
    name: "Tryout SKD #3",
    date: "2024-12-10",
    tiu: 125,
    twk: 95,
    tkp: 250,
    total: 470,
    status: "Lulus",
    passingGrade: 311,
  },
  {
    id: 4,
    name: "Tryout SKD #4",
    date: "2024-12-15",
    tiu: 115,
    twk: 85,
    tkp: 245,
    total: 445,
    status: "Lulus",
    passingGrade: 311,
  },
  {
    id: 5,
    name: "Tryout SKD #5",
    date: "2024-12-20",
    tiu: 120,
    twk: 90,
    tkp: 255,
    total: 465,
    status: "Lulus",
    passingGrade: 311,
  },
]

export default function RiwayatPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - Same as dashboard */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">SD</span>
              </div>
              <span className="font-bold text-xl text-blue-900">Sobat Dinas</span>
            </div>

            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/dashboard" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Dashboard
              </Link>
              <Link href="/dashboard/beli-paket" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Beli Paket Tryout
              </Link>
              <Link href="/dashboard/riwayat" className="text-sm font-medium text-blue-600">
                Riwayat Tryout
              </Link>
              <Link href="/dashboard/leaderboard" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Leaderboard
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" asChild>
                <Link href="/dashboard">Kembali ke Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-blue-900 mb-2">Riwayat & Analisis Tryout SKD</h1>
          <p className="text-gray-600">Lihat perkembangan performa tryout Anda dari waktu ke waktu</p>
        </div>

        {/* Progress Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              <span>Progres Performa Tryoutmu</span>
            </CardTitle>
            <CardDescription>Grafik perbandingan skor Anda dengan rata-rata nasional</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={progressData}>
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} tickLine={false} />
                  <YAxis domain={[250, 550]} tick={{ fontSize: 12 }} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                    }}
                  />
                  <ReferenceLine y={311} stroke="#ef4444" strokeDasharray="5 5" label="Passing Grade" />
                  <Line
                    type="monotone"
                    dataKey="userScore"
                    stroke="#2563eb"
                    strokeWidth={3}
                    dot={{ fill: "#2563eb", strokeWidth: 2, r: 4 }}
                    name="Skor Anda"
                  />
                  <Line
                    type="monotone"
                    dataKey="nationalAvg"
                    stroke="#6b7280"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={{ fill: "#6b7280", strokeWidth: 2, r: 3 }}
                    name="Rata-rata Nasional"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* History Table */}
        <Card>
          <CardHeader>
            <CardTitle>Riwayat Tryout Lengkap</CardTitle>
            <CardDescription>Detail hasil semua tryout yang pernah Anda kerjakan</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama Tryout</TableHead>
                    <TableHead>Tanggal</TableHead>
                    <TableHead className="text-center">Skor TIU</TableHead>
                    <TableHead className="text-center">Skor TWK</TableHead>
                    <TableHead className="text-center">Skor TKP</TableHead>
                    <TableHead className="text-center">Total Skor</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                    <TableHead className="text-center">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tryoutHistory.map((tryout) => (
                    <TableRow key={tryout.id}>
                      <TableCell className="font-medium">{tryout.name}</TableCell>
                      <TableCell>{new Date(tryout.date).toLocaleDateString("id-ID")}</TableCell>
                      <TableCell className="text-center">
                        <span
                          className={tryout.tiu >= 80 ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}
                        >
                          {tryout.tiu}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span
                          className={tryout.twk >= 65 ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}
                        >
                          {tryout.twk}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span
                          className={tryout.tkp >= 166 ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}
                        >
                          {tryout.tkp}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="font-bold text-lg">{tryout.total}</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge
                          variant={tryout.status === "Lulus" ? "default" : "destructive"}
                          className={tryout.status === "Lulus" ? "bg-green-600" : ""}
                        >
                          {tryout.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/hasil/${tryout.id}`}>
                            <Eye className="h-4 w-4 mr-1" />
                            Lihat Pembahasan
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Summary Stats */}
        <div className="grid gap-6 md:grid-cols-3 mt-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Rata-rata Skor</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">425</div>
              <div className="flex items-center text-sm text-green-600 mt-1">
                <TrendingUp className="h-4 w-4 mr-1" />
                +15 dari bulan lalu
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Tingkat Kelulusan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">80%</div>
              <div className="text-sm text-gray-500 mt-1">4 dari 5 tryout lulus</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Peningkatan Skor</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">+85</div>
              <div className="text-sm text-gray-500 mt-1">Dari tryout pertama</div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
