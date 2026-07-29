import AdminTable from '../AdminTable'

const columns = [
  { key: 'sortOrder', label: 'Order', type: 'number' },
  { key: 'platform', label: 'Platform' },
  { key: 'url', label: 'URL' },
]

export default function SocialPage() {
  return (
    <AdminTable
      table="SocialLink"
      columns={columns}
      title="Social Links"
      description="Manage footer social media links"
    />
  )
}
