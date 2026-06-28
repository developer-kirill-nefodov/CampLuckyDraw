import Segmented from '../ui/Segmented'
import { useI18n } from '../../i18n'

export default function LanguageSwitcher() {
  const { lang, setLang, languages } = useI18n()

  const options = languages.map((l) => ({
    value: l.code,
    label: l.label,
    title: l.name,
  }))

  return <Segmented className="mt-1" options={options} value={lang} onSelect={setLang} />
}
