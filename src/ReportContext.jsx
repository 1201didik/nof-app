import { createContext, useState, useEffect } from 'react'

export const ReportContext = createContext()

export function ReportProvider({ children }) {
  // Пытаемся взять данные из памяти браузера или начинаем с пустого массива
  const [reports, setReports] = useState(() => {
    const saved = localStorage.getItem('nof_reports')
    return saved ? JSON.parse(saved) : []
  })

  // Сохраняем в память при каждом изменении
  useEffect(() => {
    localStorage.setItem('nof_reports', JSON.stringify(reports))
  }, [reports])

  const addReport = (report) => {
    setReports([...reports, report])
  }

  return (
    <ReportContext.Provider value={{ reports, addReport }}>
      {children}
    </ReportContext.Provider>
  )
}