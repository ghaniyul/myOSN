import { Link } from 'react-router-dom'
import { COURSES, type Course } from '../lib/kurikulum'
import Maskot from './Maskot'

export default function Terkunci({ course }: { course: Course }) {
  const sebelum = COURSES[course.index - 1]
  return (
    <div className="mx-auto grid max-w-lg justify-items-center gap-4 px-4 py-16 text-center">
      <Maskot size={130} gaya="sedih" />
      <h1 className="font-display text-3xl font-bold">Petak {course.index + 1} masih terkunci</h1>
      <p className="text-ink-2">
        Lulus dulu di petak {course.index}: <b>{sebelum?.judul}</b> dengan nilai minimal 80, lalu petak ini terbuka.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {sebelum && <Link to={`/course/${sebelum.id}`} className="tombol tombol-utama">Ke petak {course.index}</Link>}
        <Link to="/" className="tombol">Kembali ke peta</Link>
      </div>
    </div>
  )
}
