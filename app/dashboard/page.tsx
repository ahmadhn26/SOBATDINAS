import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  BookOpen,
  Trophy,
  Target,
  TrendingUp,
  Play,
  Eye,
  ShoppingCart,
  Bell,
  User,
  Settings,
  HelpCircle,
  LogOut,
} from "lucide-react"
import Link from "next/link"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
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
              <Link href="/dashboard" className="text-sm font-medium text-blue-600">
                Dashboard
              </Link>
              <Link href="/dashboard/beli-paket" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Beli Paket Tryout
              </Link>
              <Link href="/dashboard/riwayat" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Riwayat Tryout
              </Link>
              <Link href="/dashboard/leaderboard" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Leaderboard
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <ShoppingCart className="h-4 w-4" />
                <Badge variant="destructive" className="ml-1 h-5 w-5 p-0 text-xs">
                  2
                </Badge>
              </Button>
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <User className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Akun Saya</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profil Saya</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Ganti Password</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <HelpCircle className="mr-2 h-4 w-4" />
                    <span>Bantuan</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Keluar</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-blue-900 mb-2">Selamat Datang, Andre Syahputra!</h1>
          <p className="text-gray-600">Mari lanjutkan persiapan SKD-mu hari ini</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6 sm:mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tryout Dikerjakan</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">5/15</div>
              <p className="text-xs text-muted-foreground">Paket Rekomendasi</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rata-rata Skor SKD</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">425</div>
              <p className="text-xs text-muted-foreground">+15 dari tryout terakhir</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Skor Tertinggi</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">470</div>
              <p className="text-xs text-muted-foreground">Tryout SKD #3</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Peringkat Terbaik</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">#52</div>
              <p className="text-xs text-muted-foreground">dari 3.400 peserta</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Active Packages */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">Paket Tryout Aktifmu</CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  Lanjutkan mengerjakan tryout yang belum selesai
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg gap-4">
                  <div className="space-y-1 flex-1">
                    <h3 className="font-medium">Tryout SKD #6</h3>
                    <p className="text-sm text-gray-600">Paket Rekomendasi</p>
                    <div className="flex items-center space-x-2">
                      <Progress value={0} className="w-20 sm:w-24" />
                      <span className="text-xs text-gray-500">Belum dikerjakan</span>
                    </div>
                  </div>
                  <Button asChild size="sm" className="w-full sm:w-auto">
                    <Link href="/tryout/6">
                      <Play className="h-4 w-4 mr-2" />
                      Mulai Kerjakan
                    </Link>
                  </Button>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg gap-4">
                  <div className="space-y-1 flex-1">
                    <h3 className="font-medium">Tryout SKD #5</h3>
                    <p className="text-sm text-gray-600">Paket Rekomendasi</p>
                    <div className="flex items-center space-x-2">
                      <Progress value={100} className="w-20 sm:w-24" />
                      <span className="text-xs text-green-600">Selesai - Skor: 470</span>
                    </div>
                  </div>
                  <Button variant="outline" asChild size="sm" className="w-full sm:w-auto bg-transparent">
                    <Link href="/hasil/5">
                      <Eye className="h-4 w-4 mr-2" />
                      Lihat Hasil
                    </Link>
                  </Button>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg gap-4">
                  <div className="space-y-1 flex-1">
                    <h3 className="font-medium">Tryout SKD #4</h3>
                    <p className="text-sm text-gray-600">Paket Rekomendasi</p>
                    <div className="flex items-center space-x-2">
                      <Progress value={100} className="w-20 sm:w-24" />
                      <span className="text-xs text-green-600">Selesai - Skor: 445</span>
                    </div>
                  </div>
                  <Button variant="outline" asChild size="sm" className="w-full sm:w-auto bg-transparent">
                    <Link href="/hasil/4">
                      <Eye className="h-4 w-4 mr-2" />
                      Lihat Hasil
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recommended Packages */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Tingkatkan Persiapanmu</CardTitle>
                <CardDescription>Paket lain yang mungkin kamu butuhkan</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <div className="space-y-2">
                    <h3 className="font-medium">Paket Intensif</h3>
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-blue-600">Rp850.000</span>
                      <span className="text-sm text-gray-500 line-through">Rp1.000.000</span>
                    </div>
                    <ul className="text-xs text-gray-600 space-y-1">
                      <li>• 30x Tryout SKD Premium</li>
                      <li>• 5x Tryout SKB</li>
                      <li>• Masa aktif 1 tahun</li>
                    </ul>
                    <Button size="sm" className="w-full" asChild>
                      <Link href="/beli/intensif">Beli Sekarang</Link>
                    </Button>
                  </div>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="space-y-2">
                    <h3 className="font-medium">Paket Hemat</h3>
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-blue-600">Rp150.000</span>
                      <span className="text-sm text-gray-500 line-through">Rp200.000</span>
                    </div>
                    <ul className="text-xs text-gray-600 space-y-1">
                      <li>• 5x Tryout SKD Premium</li>
                      <li>• Masa aktif 3 bulan</li>
                      <li>• Peringkat per sesi</li>
                    </ul>
                    <Button size="sm" variant="outline" className="w-full bg-transparent" asChild>
                      <Link href="/beli/hemat">Beli Sekarang</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
