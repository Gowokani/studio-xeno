import AdminTable from '../AdminTable'

const columns = [
  { key: 'sortOrder', label: 'Order', type: 'number' },
  { key: 'icon', label: 'Icon' },
  { key: 'title', label: 'Title' },
  { key: 'desc', label: 'Description', type: 'textarea' },
]

export default function ProcessPage() {
  return (
    <AdminTable
      table="ProcessStep"
      columns={columns}
      title="Process Steps"
      description="Manage your workflow process"
    />
  )
}
