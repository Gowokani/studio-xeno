import AdminTable from '../AdminTable'

const columns = [
  { key: 'sortOrder', label: 'Order', type: 'number' },
  { key: 'name', label: 'Client Name' },
]

export default function ClientsPage() {
  return (
    <AdminTable
      table="Client"
      columns={columns}
      title="Clients"
      description="Manage client logos/brands"
    />
  )
}
