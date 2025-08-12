"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { CheckCircle, XCircle, Eye, Search } from "lucide-react"

// Mock data
const verifikasiPembayaran = [
  {
    id: "TRX001",
    nama: "Ahmad Rizki",
    paket: "Paket Rekomendasi",
    jumlah: 400000,
    tanggal: "2025-01-15",
    bukti: "/bukti-transfer.png",
    status: "Pending",
  },
  {
    id: "TRX002",
    nama: "Siti Nurhaliza",
    paket: "Paket Hemat",
    jumlah: 150000,
    tanggal: "2025-01-14",
    bukti: "/bukti-transfer.png",
    status: "Pending",
  },
]

const riwayatTransaksi = [
  {
    id: "TRX003",
    nama: "Budi Santoso",
    paket: "Paket Intensif",
    tanggal: "2025-01-13",
    jumlah: 850000,
    status: "Berhasil",
    metode: "Transfer Bank",
  },
  {
    id: "TRX004",
    nama: "Rina Puspita",
    paket: "Paket Rekomendasi",
    tanggal: "2025-01-12",
    jumlah: 400000,
    status: "Berhasil",
    metode: "E-Wallet",
  },
  {
    id: "TRX005",
    nama: "Dedi Kurniawan",
    paket: "Paket Hemat",
    tanggal: "2025-01-11",
    jumlah: 150000,
    status: "Gagal",
    metode: "Kartu Kredit",
  },
]

const pengguna = [
  {
    id: 1,
    nama: "Ahmad Rizki",
    email: "ahmad@email.com",
    tanggalDaftar: "2025-01-10",
    paketAktif: "Paket Rekomendasi",
    status: "Aktif",
  },
  {
    id: 2,
    nama: "Siti Nurhaliza",
    email: "siti@email.com",
    tanggalDaftar: "2025-01-09",
    paketAktif: "Paket Hemat",
    status: "Aktif",
  },
  {
    id: 3,
    nama: "Budi Santoso",
    email: "budi@email.com",
    tanggalDaftar: "2025-01-08",
    paketAktif: "-",
    status: "Tidak Aktif",
  },
]

export default function PenjualanPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("verifikasi")

  const handleVerifikasi = (id: string, action: "approve" | "reject") => {
    console.log(`${action} transaction ${id}`)
    // Handle verification logic here
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Manajemen Penjualan</h1>
          <p className="text-gray-600">Kelola verifikasi pembayaran dan data pengguna</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="verifikasi">Verifikasi Pembayaran</TabsTrigger>
          <TabsTrigger value="riwayat">Riwayat Transaksi</TabsTrigger>
          <TabsTrigger value="pengguna">Manajemen Pengguna</TabsTrigger>
        </TabsList>

        <TabsContent value="verifikasi" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Verifikasi Pembayaran</CardTitle>
              <CardDescription>Verifikasi pembayaran yang masuk dari pengguna</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID Transaksi</TableHead>
                    <TableHead>Nama User</TableHead>
                    <TableHead>Paket</TableHead>
                    <TableHead>Jumlah</TableHead>
                    <TableHead>Tanggal</TableHead>
                    <TableHead>Bukti</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {verifikasiPembayaran.map((transaksi) => (
                    <TableRow key={transaksi.id}>
                      <TableCell className="font-medium">{transaksi.id}</TableCell>
                      <TableCell>{transaksi.nama}</TableCell>
                      <TableCell>{transaksi.paket}</TableCell>
                      <TableCell>Rp {transaksi.jumlah.toLocaleString("id-ID")}</TableCell>
                      <TableCell>{transaksi.tanggal}</TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4 mr-1" />
                              Lihat
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Bukti Transfer - {transaksi.id}</DialogTitle>
                              <DialogDescription>Bukti pembayaran dari {transaksi.nama}</DialogDescription>
                            </DialogHeader>
                            <div className="flex justify-center">
                              <img
                                src={transaksi.bukti || "/placeholder.svg"}
                                alt="Bukti Transfer"
                                className="max-w-full h-auto rounded-lg"
                              />
                            </div>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            onClick={() => handleVerifikasi(transaksi.id, "approve")}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Verifikasi
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleVerifikasi(transaksi.id, "reject")}
                          >
                            <XCircle className="w-4 h-4 mr-1" />
                            Tolak
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="riwayat" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Riwayat Transaksi</CardTitle>
                  <CardDescription>Semua transaksi yang telah diproses</CardDescription>
                </div>
                <div className="flex space-x-2">
                  <Select>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Semua</SelectItem>
                      <SelectItem value="berhasil">Berhasil</SelectItem>
                      <SelectItem value="gagal">Gagal</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Metode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Semua</SelectItem>
                      <SelectItem value="transfer">Transfer Bank</SelectItem>
                      <SelectItem value="ewallet">E-Wallet</SelectItem>
                      <SelectItem value="credit">Kartu Kredit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Nama</TableHead>
                    <TableHead>Paket</TableHead>
                    <TableHead>Tanggal</TableHead>
                    <TableHead>Jumlah</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Metode</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {riwayatTransaksi.map((transaksi) => (
                    <TableRow key={transaksi.id}>
                      <TableCell className="font-medium">{transaksi.id}</TableCell>
                      <TableCell>{transaksi.nama}</TableCell>
                      <TableCell>{transaksi.paket}</TableCell>
                      <TableCell>{transaksi.tanggal}</TableCell>
                      <TableCell>Rp {transaksi.jumlah.toLocaleString("id-ID")}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            transaksi.status === "Berhasil"
                              ? "default"
                              : transaksi.status === "Gagal"
                                ? "destructive"
                                : "secondary"
                          }
                        >
                          {transaksi.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{transaksi.metode}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pengguna" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Manajemen Pengguna</CardTitle>
                  <CardDescription>Kelola data pengguna terdaftar</CardDescription>
                </div>
                <div className="flex space-x-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Cari pengguna..." className="pl-8 w-64" />
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Tanggal Daftar</TableHead>
                    <TableHead>Paket Aktif</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pengguna.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.nama}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>{user.tanggalDaftar}</TableCell>
                      <TableCell>{user.paketAktif}</TableCell>
                      <TableCell>
                        <Badge variant={user.status === "Aktif" ? "default" : "secondary"}>{user.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            Detail
                          </Button>
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                          <Button variant="outline" size="sm">
                            Reset Password
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
