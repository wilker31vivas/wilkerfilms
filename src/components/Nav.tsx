import { useTranslation } from 'react-i18next'
export default function Nav() {
  const {t} = useTranslation()
  return (
    <nav className='container-nav'>
      <h1 className='logo'>{t("title")}</h1>
    </nav>
  )
}
