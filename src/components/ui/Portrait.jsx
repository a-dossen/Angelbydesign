export default function Portrait() {
  return (
    <figure className="portrait">
      <div className="portrait__lace" aria-hidden="true">
        <span>.-~*~-. .-~*~-. .-~*~-. .-~*~-. .-~*~-.</span>
        <span>.-~*~-. .-~*~-. .-~*~-. .-~*~-. .-~*~-.</span>
      </div>
      <img
        src="/images/about-untitled.png"
        alt="Angeline Dossen in a black leather outfit against a radiating gold starburst."
      />
      <figcaption>
        <span className="anno">Portrait · 01</span>
        Angeline Dossen
      </figcaption>
    </figure>
  )
}
