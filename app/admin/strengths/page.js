import AdminTable from '../AdminTable'

const columns = [
  { key: 'sortOrder', label: 'Order', type: 'number' },
  { key: 'icon', label: 'Icon' },
  { key: 'title', label: 'Title' },
  { key: 'sub', label: 'Subtitle' },
]

export default function StrengthsPage() {
  return (
    <AdminTable
      table="Strength"
      columns={columns}
      title="Strengths"
      description="Manage about section strengths"
    />
  )
}
