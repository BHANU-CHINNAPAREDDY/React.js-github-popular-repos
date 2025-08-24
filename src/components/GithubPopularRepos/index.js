import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LanguageFilterItem from '../LanguageFilterItem'
import RepositoryItem from '../RepositoryItem'

import './index.css'

const languageFiltersData = [
  {id: 'ALL', language: 'All'},
  {id: 'JAVASCRIPT', language: 'Javascript'},
  {id: 'RUBY', language: 'Ruby'},
  {id: 'JAVA', language: 'Java'},
  {id: 'CSS', language: 'CSS'},
]

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class GithubPopularRepos extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    repositoriesList: [],
    activeLanguageId: languageFiltersData[0].id,
  }

  componentDidMount() {
    this.getReposList()
  }

  updateLanguageId = id =>
    this.setState({activeLanguageId: id}, this.getReposList)

  getReposList = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {activeLanguageId} = this.state
    const apiUrl = `https://apis.ccbp.in/popular-repos?language=${activeLanguageId}`
    const options = {
      method: 'GET',
    }
    try {
      const response = await fetch(apiUrl, options)
      if (response.ok === true) {
        const responseData = await response.json()
        const fetchedData = await responseData.popular_repos
        const updatedData = fetchedData.map(data => ({
          name: data.name,
          id: data.id,
          issuesCount: data.issues_count,
          forksCount: data.forks_count,
          starsCount: data.stars_count,
          avatarUrl: data.avatar_url,
        }))
        this.setState({
          apiStatus: apiStatusConstants.success,
          repositoriesList: updatedData,
        })
        //   console.log(updatedData)
      } else {
        this.setState({apiStatus: apiStatusConstants.failure})
      }
    } catch (error) {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderTabsList = () => {
    const {activeLanguageId} = this.state
    return (
      <div>
        <ul className="tabs-list">
          {languageFiltersData.map(eachLanguage => (
            <LanguageFilterItem
              languageDetails={eachLanguage}
              key={eachLanguage.id}
              activeLanguage={activeLanguageId === eachLanguage.id}
              updateLanguageId={this.updateLanguageId}
            />
          ))}
        </ul>
      </div>
    )
  }

  renderReposList = () => {
    const {repositoriesList} = this.state
    return (
      <ul className="repos-list-container">
        {repositoriesList.map(eachRepository => (
          <RepositoryItem
            repositoryDetails={eachRepository}
            key={eachRepository.id}
          />
        ))}
      </ul>
    )
  }

  renderFailureView = () => (
    <div className="failure-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
        alt="failure view"
        className="failure-img"
      />
      <p className="failure-description">Something Went Wrong</p>
    </div>
  )

  renderLoadingView = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#0284c7" height={80} width={80} />
    </div>
  )

  renderReposView = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderReposList()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="repos-container">
        <h1 className="heading">Popular</h1>
        {this.renderTabsList()}
        {this.renderReposView()}
      </div>
    )
  }
}

export default GithubPopularRepos
