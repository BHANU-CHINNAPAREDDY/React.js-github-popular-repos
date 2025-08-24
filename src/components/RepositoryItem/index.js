import './index.css'

const RepositoryItem = props => {
  const {repositoryDetails} = props
  const {
    name,
    avatarUrl,
    issuesCount,
    starsCount,
    forksCount,
  } = repositoryDetails
  return (
    <li className="repository-container">
      <div className="repository">
        <img src={avatarUrl} alt={name} className="repository-img" />
        <p className="repository-name">{name}</p>
        <p className="repository-details">
          <img
            src="https://assets.ccbp.in/frontend/react-js/stars-count-img.png"
            alt="stars"
            className="details-icon"
          />
          {starsCount} stars
        </p>
        <p className="repository-details">
          <img
            src="https://assets.ccbp.in/frontend/react-js/forks-count-img.png"
            alt="forks"
            className="details-icon"
          />
          {forksCount} forks
        </p>
        <p className="repository-details">
          <img
            src="https://assets.ccbp.in/frontend/react-js/issues-count-img.png"
            alt="issues"
            className="details-icon"
          />
          {issuesCount} open issues
        </p>
      </div>
    </li>
  )
}
export default RepositoryItem
