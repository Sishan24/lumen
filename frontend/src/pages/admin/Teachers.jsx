import React, { useState, useEffect } from 'react'
import PageHeader from '../../components/common/PageHeader'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import EmptyState from '../../components/common/EmptyState'
import { adminService } from '../../services/adminService'
import { GraduationCap, Mail, Briefcase } from 'lucide-react'

export default function AdminTeachers() {
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    adminService.getAllTeachers()
      .then(res => setTeachers(res.data?.data || res.data || []))
      .catch(() => setError('Failed to load teachers'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-6">
      <PageHeader
        title="Teachers"
        subtitle="All registered teachers in the system"
        icon={<GraduationCap className="w-6 h-6" />}
      />

      {error && (
        <div className="glass-card p-4 border border-red-200 text-red-600 rounded-xl">{error}</div>
      )}

      {!error && teachers.length === 0 && (
        <EmptyState title="No teachers found" description="No teachers have been registered yet." />
      )}

      {teachers.length > 0 && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Email</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Department</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Subjects</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {teachers.map(t => (
                  <tr key={t.id} className="hover:bg-white/10 transition-colors">
                    <td className="py-3 px-4 font-medium text-gray-800">{t.fullName || t.user?.fullName}</td>
                    <td className="py-3 px-4 text-gray-600 flex items-center gap-1">
                      <Mail className="w-3 h-3" />{t.email || t.user?.email}
                    </td>
                    <td className="py-3 px-4 text-gray-600">
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-3 h-3" />{t.department || '—'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{t.subjectCount ?? (t.subjects?.length ?? '—')}</td>
                    <td className="py-3 px-4">
                      <Badge variant={t.active !== false ? 'success' : 'danger'}>
                        {t.active !== false ? 'Active' : 'Inactive'}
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
