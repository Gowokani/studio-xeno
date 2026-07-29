import AdminTable from '../AdminTable'

const columns = [
  { key: 'sortOrder', label: 'Order', type: 'number' },
  { key: 'icon', label: 'Icon' },
  { key: 'label', label: 'Label' },
  { key: 'name', label: 'Name' },
  { key: 'desc', label: 'Description', type: 'textarea' },
  { key: 'tags', label: 'Tags (JSON array)', type: 'json' },
]

export default function ServicesPage() {
  return (
    <AdminTable
      table="Service"
      columns={columns}
      title="Services"
      description="Manage your service offerings"
    />
  )
}
