import AdminTable from '../AdminTable'

const columns = [
  { key: 'sortOrder', label: 'Order', type: 'number' },
  { key: 'stars', label: 'Stars' },
  { key: 'text', label: 'Text', type: 'textarea' },
  { key: 'avatarLetter', label: 'Avatar Letter' },
  { key: 'authorName', label: 'Author Name' },
  { key: 'authorRole', label: 'Author Role' },
]

export default function TestimonialsPage() {
  return (
    <AdminTable
      table="Testimonial"
      columns={columns}
      title="Testimonials"
      description="Manage client testimonials"
    />
  )
}
