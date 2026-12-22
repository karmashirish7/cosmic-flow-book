import { Link } from 'react-router-dom'
import CourseLayout from './CourseLayout'
import { SECTIONS, type SectionId } from '@/lib/course'
import { useT } from '@/i18n/language'

export default function ComingSoon({ id }: { id: SectionId }) {
  const section = SECTIONS.find(s => s.id === id)!
  const t = useT()
  const title = t(section.title.en, section.title.ne)
  return (
    <CourseLayout title={title}>
      <h1 className="font-serif text-3xl font-semibold text-gold">{title}</h1>
      <p className="mt-2 text-muted-foreground">{t(section.blurb.en, section.blurb.ne)}</p>
      <p className="mt-10 rounded-xl border border-dashed border-border p-8 text-center text-muted-foreground">
        {t('This part of the course is coming soon. Start with ', 'कोर्सको यो भाग छिट्टै आउँदैछ। सुरु गर्नुहोस्: ')}
        <Link to="/course/concepts" className="text-primary underline">{t('Concepts & Theory', 'अवधारणा र सिद्धान्त')}</Link>
      </p>
    </CourseLayout>
  )
}
