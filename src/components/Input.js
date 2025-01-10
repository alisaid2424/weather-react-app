
const Input = ({location , handleInputChange}) => {
  return (
    <div>
        <input
          type="text"
          placeholder="Search from location..."
          value={location}
          onChange={(e) => handleInputChange(e)}
        />
    </div>
  )
}

export default Input
