import AdminTable from '../AdminTable'

const columns = [
  { key: 'sortOrder', label: 'Order', type: 'number' },
  { key: 'slug', label: 'Slug' },
  { key: 'category', label: 'Category' },
  { key: 'label', label: 'Label' },
  { key: 'title', label: 'Title' },
  { key: 'emoji', label: 'Emoji' },
  { key: 'desc', label: 'Description', type: 'textarea' },
  { key: 'breakdown', label: 'Breakdown', type: 'textarea' },
  { key: 'tools', label: 'Tools (JSON)', type: 'json' },
  { key: 'toolsDisplay', label: 'Tools Display' },
  { key: 'bgClass', label: 'BG Class' },
]

export default function PortfolioPage() {
  return (
    <AdminTable
      table="PortfolioProject"
      columns={columns}
      title="Portfolio Projects"
      description="Manage your portfolio showcase"
    />
  )
}
