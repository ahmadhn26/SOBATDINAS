"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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
import { Plus, Edit, Trash2, Eye } from "lucide-react"

// Mock data
const paketTryout = [
  { id: 1, nama: "Paket Hemat", harga: 150000, fitur: "5x Tryout, 3 bulan", status: "Aktif" },
  { id: 2, nama: "Paket Rekomendasi", harga: 400000, fitur: "15x Tryout, 6 bulan", status: "Aktif" },
  { id: 3, nama: "Paket Intensif", harga: 850000, fitur: "30x Tryout, 1 tahun", status: "Aktif" },
]

const bankSoal = [
  { id: 1, soal: "Pancasila sebagai dasar negara...", kategori: "TWK", subMateri: "Pancasila", tingkat: "Mudah" },
  { id: 2, soal: "Jika x + 2 = 5, maka x = ...", kategori: "TIU", subMateri: "Matematika", tingkat: "Mudah" },
  { id: 3, soal: "Dalam situasi konflik...", kategori: "TKP", subMateri: "Kepemimpinan", tingkat: "Sedang" },
]

const sesiTryout = [
  { id: 1, nama: "Tryout SKD #1", jumlahSoal: 110, status: "Aktif" },
  { id: 2, nama: "Tryout SKD #2", jumlahSoal: 110, status: "Draft" },
  { id: 3, nama: "Tryout SKD #3", jumlahSoal: 110, status: "Aktif" },
]

export default function KontenPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("paket")

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Manajemen Konten</h1>
          <p className="text-gray-600">Kelola paket tryout, bank soal, dan sesi ujian</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="paket">Paket Tryout</TabsTrigger>
          <TabsTrigger value="soal">Bank Soal</TabsTrigger>
          <TabsTrigger value="sesi">Sesi Tryout</TabsTrigger>
        </TabsList>

        <TabsContent value="paket" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Paket Tryout</CardTitle>
                  <CardDescription>Kelola paket tryout yang tersedia</CardDescription>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Tambah Paket
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Tambah Paket Baru</DialogTitle>
                      <DialogDescription>Buat paket tryout baru</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="nama">Nama Paket</Label>
                        <Input id="nama" placeholder="Contoh: Paket Premium" />
                      </div>
                      <div>
                        <Label htmlFor="harga">Harga</Label>
                        <Input id="harga" type="number" placeholder="150000" />
                      </div>
                      <div>
                        <Label htmlFor="deskripsi">Deskripsi</Label>
                        <Textarea id="deskripsi" placeholder="Deskripsi paket..." />
                      </div>
                      <div>
                        <Label htmlFor="jumlahSesi">Jumlah Sesi</Label>
                        <Input id="jumlahSesi" type="number" placeholder="5" />
                      </div>
                      <div>
                        <Label htmlFor="masaAktif">Masa Aktif (bulan)</Label>
                        <Input id="masaAktif" type="number" placeholder="3" />
                      </div>
                      <Button className="w-full">Simpan Paket</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama Paket</TableHead>
                    <TableHead>Harga</TableHead>
                    <TableHead>Fitur</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paketTryout.map((paket) => (
                    <TableRow key={paket.id}>
                      <TableCell className="font-medium">{paket.nama}</TableCell>
                      <TableCell>Rp {paket.harga.toLocaleString("id-ID")}</TableCell>
                      <TableCell>{paket.fitur}</TableCell>
                      <TableCell>
                        <Badge variant={paket.status === "Aktif" ? "default" : "secondary"}>{paket.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="w-4 h-4" />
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

        <TabsContent value="soal" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Bank Soal</CardTitle>
                  <CardDescription>Kelola soal-soal tryout</CardDescription>
                </div>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Tambah Soal
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-4 mb-4">
                <Select>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua</SelectItem>
                    <SelectItem value="TWK">TWK</SelectItem>
                    <SelectItem value="TIU">TIU</SelectItem>
                    <SelectItem value="TKP">TKP</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Tingkat" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua</SelectItem>
                    <SelectItem value="Mudah">Mudah</SelectItem>
                    <SelectItem value="Sedang">Sedang</SelectItem>
                    <SelectItem value="Sulit">Sulit</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Soal</TableHead>
                    <TableHead>Kategori</TableHead>
                    <TableHead>Sub-materi</TableHead>
                    <TableHead>Tingkat</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bankSoal.map((soal) => (
                    <TableRow key={soal.id}>
                      <TableCell className="max-w-xs truncate">{soal.soal}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{soal.kategori}</Badge>
                      </TableCell>
                      <TableCell>{soal.subMateri}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            soal.tingkat === "Mudah"
                              ? "default"
                              : soal.tingkat === "Sedang"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {soal.tingkat}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="w-4 h-4" />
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

        <TabsContent value="sesi" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Sesi Tryout</CardTitle>
                  <CardDescription>Kelola sesi tryout yang tersedia</CardDescription>
                </div>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Buat Sesi
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama Sesi</TableHead>
                    <TableHead>Jumlah Soal</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sesiTryout.map((sesi) => (
                    <TableRow key={sesi.id}>
                      <TableCell className="font-medium">{sesi.nama}</TableCell>
                      <TableCell>{sesi.jumlahSoal}</TableCell>
                      <TableCell>
                        <Badge variant={sesi.status === "Aktif" ? "default" : "secondary"}>{sesi.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="w-4 h-4" />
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
