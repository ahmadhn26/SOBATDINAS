"use client"

import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, Trophy, Users, FileText, BarChart3 } from "lucide-react"

// Mock data for exam result
const examResult = {
  id: "1",
  name: "Tryout SKD Premium #1",
  totalScore: 425,
  status: "LULUS",
  passingGrade: 311,
  scores: {
    twk: { score: 80, passingGrade: 65, status: "LULUS" },
    tiu: { score: 115, passingGrade: 80, status: "LULUS" },
    tkp: { score: 157, passingGrade: 166, status: "TIDAK LULUS" },
  },
  rank: 52,
  totalParticipants: 3400,
  completedAt: "2025-01-08T10:30:00Z",
}

export default function ExamResultPage() {
  const params = useParams()
  const router = useRouter()
  const tryoutId = params.id as string

  const getScoreColor = (status: string) => {
    return status === "LULUS" ? "text-green-600" : "text-red-600"
  }

  const getStatusBadge = (status: string) => {
    return status === "LULUS" ? (
      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
        <CheckCircle className="w-4 h-4 mr-1" />
        LULUS
      </Badge>
    ) : (
      <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
        <XCircle className="w-4 h-4 mr-1" />
        TIDAK LULUS
      </Badge>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Hasil Tryout SKD: {examResult.name}</h1>
          <p className="text-gray-600">
            Selesai pada{" "}
            {new Date(examResult.completedAt).toLocaleDateString("id-ID", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>

        {/* Total Score */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="relative inline-flex items-center justify-center w-32 h-32 mb-4">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-blue-600"></div>
                <div className="relative bg-white rounded-full w-28 h-28 flex items-center justify-center">
                  <span className="text-3xl font-bold text-gray-900">{examResult.totalScore}</span>
                </div>
              </div>
              <div className="mb-4">{getStatusBadge(examResult.status)}</div>
              <p className="text-gray-600">Passing Grade: {examResult.passingGrade}</p>
            </div>
          </CardContent>
        </Card>

        {/* Score Breakdown */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Rincian Skor per Materi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Materi</th>
                    <th className="text-center py-3 px-4 font-medium text-gray-900">Passing Grade</th>
                    <th className="text-center py-3 px-4 font-medium text-gray-900">Skor Kamu</th>
                    <th className="text-center py-3 px-4 font-medium text-gray-900">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-4 px-4 font-medium">TWK (Tes Wawasan Kebangsaan)</td>
                    <td className="text-center py-4 px-4">{examResult.scores.twk.passingGrade}</td>
                    <td className={`text-center py-4 px-4 font-bold ${getScoreColor(examResult.scores.twk.status)}`}>
                      {examResult.scores.twk.score}
                    </td>
                    <td className="text-center py-4 px-4">{getStatusBadge(examResult.scores.twk.status)}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-4 px-4 font-medium">TIU (Tes Intelegensi Umum)</td>
                    <td className="text-center py-4 px-4">{examResult.scores.tiu.passingGrade}</td>
                    <td className={`text-center py-4 px-4 font-bold ${getScoreColor(examResult.scores.tiu.status)}`}>
                      {examResult.scores.tiu.score}
                    </td>
                    <td className="text-center py-4 px-4">{getStatusBadge(examResult.scores.tiu.status)}</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-4 font-medium">TKP (Tes Karakteristik Pribadi)</td>
                    <td className="text-center py-4 px-4">{examResult.scores.tkp.passingGrade}</td>
                    <td className={`text-center py-4 px-4 font-bold ${getScoreColor(examResult.scores.tkp.status)}`}>
                      {examResult.scores.tkp.score}
                    </td>
                    <td className="text-center py-4 px-4">{getStatusBadge(examResult.scores.tkp.status)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Performance Summary */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Trophy className="w-5 h-5 mr-2" />
                Peringkat Kamu
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">#{examResult.rank}</div>
                <p className="text-gray-600">dari {examResult.totalParticipants.toLocaleString("id-ID")} peserta</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Persentil
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {Math.round((1 - examResult.rank / examResult.totalParticipants) * 100)}%
                </div>
                <p className="text-gray-600">Lebih baik dari peserta lain</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => router.push(`/tryout/${tryoutId}/pembahasan`)}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <FileText className="w-4 h-4 mr-2" />
            Lihat Pembahasan Lengkap
          </Button>
          <Button variant="outline" onClick={() => router.push(`/dashboard/leaderboard?tryout=${tryoutId}`)}>
            <Trophy className="w-4 h-4 mr-2" />
            Lihat Peringkat
          </Button>
          <Button variant="outline" onClick={() => router.push("/dashboard")}>
            Kembali ke Dashboard
          </Button>
        </div>
      </div>
    </div>
  )
}
