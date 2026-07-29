import AdminTable from '../AdminTable'

const columns = [
  { key: 'sortOrder', label: 'Order', type: 'number' },
  { key: 'label', label: 'Label' },
  { key: 'href', label: 'Href' },
  { key: 'isCta', label: 'CTA Button', type: 'boolean' },
]

export default function NavigationPage() {
  return (
    <AdminTable
      table="NavigationLink"
      columns={columns}
      title="Navigation Links"
      description="Manage navbar navigation items"
    />
  )
}
