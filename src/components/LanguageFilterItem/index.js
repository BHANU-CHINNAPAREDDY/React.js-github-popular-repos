import './index.css'

const LanguageFilterItem = props => {
  const {languageDetails, activeLanguage, updateLanguageId} = props
  const {id, language} = languageDetails
  const activebtnClass = activeLanguage ? 'active-btn' : ''
  const onSelectLanguage = () => {
    updateLanguageId(id)
  }
  return (
    <li className="language-container">
      <button
        type="button"
        className={`language-btn ${activebtnClass}`}
        onClick={onSelectLanguage}
      >
        {language}
      </button>
    </li>
  )
}
export default LanguageFilterItem
