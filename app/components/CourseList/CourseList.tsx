import CourseItem from './CourseItem'

const courses = [
  {
    id: 1,
    title: '3 Habitados para el trabajo de hoy 2501',
    date: '30/07/2025',
    status: 'Cursando',
    type: 'Vor curso'
  },
  // ... otros cursos del screenshot
]

export default function CourseList() {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Curso</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estatus</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {courses.map((course) => (
              <CourseItem key={course.id} course={course} />
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="px-6 py-3 bg-gray-50 flex items-center justify-between border-t border-gray-200">
        <span className="text-sm text-gray-500">
          Mostrando 1 a 5 de 9 registros
        </span>
        <div className="flex space-x-2">
          <button className="px-3 py-1 border rounded text-sm">Anterior</button>
          <button className="px-3 py-1 border rounded bg-blue-50 text-blue-600 text-sm">2</button>
          <button className="px-3 py-1 border rounded text-sm">Siguiente</button>
        </div>
      </div>
    </div>
  )
}