// Write your code here
import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import AppointmentItem from '../AppointmentItem'
import './index.css'

const intialAppointmentsList = []

class Appointments extends Component {
  state = {
    appointmentsList: intialAppointmentsList,
    title: '',
    date: '',
    isStartedBtnClicked: false,
  }

  onChangeTitle = event => {
    this.setState({title: event.target.value})
  }

  onChangeTime = event => {
    this.setState({date: event.target.value})
  }

  onAddAppointment = event => {
    event.preventDefault()
    const {title, date} = this.state
    const newAppointment = {
      id: uuidv4(),
      title,
      date,
      isStarted: false,
    }
    this.setState(prevState => ({
      appointmentsList: [...prevState.appointmentsList, newAppointment],
      title: '',
      date: '',
    }))
  }

  onStaredBtnClick = () => {
    this.setState(prevState => ({
      isStartedBtnClicked: !prevState.isStartedBtnClicked,
    }))
  }

  onToggleFavourite = id => {
    this.setState(prevState => ({
      appointmentsList: prevState.appointmentsList.map(eachAppointment => {
        if (eachAppointment.id === id) {
          return {...eachAppointment, isStarted: !eachAppointment.isStarted}
        }
        return eachAppointment
      }),
    }))
  }

  render() {
    const {appointmentsList, title, date, isStartedBtnClicked} = this.state
    const startBtnClassName = isStartedBtnClicked ? 'active-star-btn' : ''
    const renderList = isStartedBtnClicked
      ? appointmentsList.filter(each => each.isStarted === true)
      : appointmentsList
    return (
      <div className="bg-container">
        <div className="app-container">
          <h1 className="title">Add Appointments</h1>
          <div className="form-container">
            <form onSubmit={this.onAddAppointment}>
              <label htmlFor="title">Title</label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={this.onChangeTitle}
                className="input-field"
                placeholder="Title"
              />
              <label htmlFor="datetime">Date</label>
              <input
                type="date"
                id="datetime"
                value={date}
                onChange={this.onChangeTime}
                className="input-field"
              />
              <button type="submit" className="form-button">
                Add
              </button>
            </form>
            <img
              src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
              alt="appointments"
              className="appointments-image"
            />
          </div>
          <hr className="seperator" />
          <div className="bottom-top-contents">
            <p className="sub-title">Appointments</p>
            <button
              type="button"
              className={`normal-button ${startBtnClassName}`}
              onClick={this.onStaredBtnClick}
            >
              Starred
            </button>
          </div>
          <ul className="appointments-container">
            {renderList.map(eachAppointment => (
              <AppointmentItem
                appointmentDetails={eachAppointment}
                onToggleFavourite={this.onToggleFavourite}
                key={eachAppointment.id}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Appointments
