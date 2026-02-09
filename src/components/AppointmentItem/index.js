// Write your code here
import './index.css'
import {format} from 'date-fns'

const AppointmentItem = props => {
  const {appointmentDetails, onToggleFavourite} = props
  const {id, title, date, isStarted} = appointmentDetails
  const onBtnClick = () => {
    onToggleFavourite(id)
  }
  const formattedDate = date ? format(new Date(date), 'dd MMMM yyyy, EEEE') : ''

  const imgUrl = isStarted
    ? 'https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png'
  return (
    <li className="individual-appointment">
      <div className="individual-app-top-content">
        <p className="appointment-name">{title}</p>
        <button type="button" onClick={onBtnClick} data-testid="star">
          <img className="star-img" alt="star" src={imgUrl} />
        </button>
      </div>
      <p className="appointment-date">Date: {formattedDate}</p>
    </li>
  )
}

export default AppointmentItem
