import formatDay from "./formatDay"
import getWeatherIcon from "./getWeatherIcon"

const Day = ({ date, max, min, code, isToday }) => {
  return (
    <li className="day">
        <span>{getWeatherIcon(code)}</span>
        <p>{isToday ? "Today" : formatDay(date)}</p>
        <p>
        {Math.floor(min)}&deg; &mdash; <strong>{Math.ceil(max)}&deg;</strong>
        </p>
    </li>
  )
}

export default Day
