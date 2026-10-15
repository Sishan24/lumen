import React, { useState, useEffect } from 'react'
import PageHeader from '../../components/common/PageHeader'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import EmptyState from '../../components/common/EmptyState'
import { adminService } from '../../services/adminService'
import { Users, Mail, BookOpen } from 'lucide-react'

export default function AdminStudents() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    adminService.getAllStudents()
      .then(res => setStudents(res.data?.data || res.data || []))
      .catch(() => setError('Failed to load students'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-6">
      <PageHeader
        title="Students"
        subtitle="All registered students in the system"
        icon={<Users className="w-6 h-6" />}
      />

      {error && (
        <div className="glass-card p-4 border border-red-200 text-red-600 rounded-xl">{error}</div>
      )}

      {!error && students.length === 0 && (
        <EmptyState title="No students found" description="No students have been registered yet." />
      )}

      {students.length > 0 && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Email</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Roll No</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Semester</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {students.map(s => (
                  <tr key={s.id} className="hover:bg-white/10 transition-colors">
                    <td className="py-3 px-4 font-medium text-gray-800">{s.fullName || s.user?.fullName}</td>
                    <td className="py-3 px-4 text-gray-600 flex items-center gap-1">
                      <Mail className="w-3 h-3" />{s.email || s.user?.email}
                    </td>
                    <td className="py-3 px-4 text-gray-600">{s.rollNumber || '—'}</td>
                    <td className="py-3 px-4 text-gray-600">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-3 h-3" />Sem {s.currentSemester || '—'}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={s.active !== false ? 'success' : 'danger'}>
                        {s.active !== false ? 'Active' : 'Inactive'}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  )
}
