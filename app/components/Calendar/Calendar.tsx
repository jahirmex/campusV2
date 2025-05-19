export default function Calendar() {
  const weeks = [
    [27, 28, 29, 30, 1, 2, null],
    [4, 5, 6, 7, 8, 9, null],
    [11, 12, 13, 14, 15, 16, null],
    [18, 19, 20, 21, 22, 23, null]
  ]

  const days = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb']

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <table className="w-full">
        <thead>
          <tr>
            {days.map((day) => (
              <th key={day} className="text-sm font-medium text-gray-500 pb-2">
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, i) => (
            <tr key={i}>
              {week.map((day, j) => (
                <td key={`${i}-${j}`} className="py-2 text-center">
                  {day && (
                    <span className={`inline-block w-6 h-6 rounded-full ${
                      day === 30 ? 'bg-blue-100 text-blue-800' : ''
                    }`}>
                      {day}
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}