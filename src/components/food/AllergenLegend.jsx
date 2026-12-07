import { ALLERGENI, allergenIcon } from '../../data/allergeni'

export default function AllergenLegend() {
  return (
    <section className="allergen-legend" aria-labelledby="allergeni-title">
      <h2 id="allergeni-title" className="allergen-legend__title">Allergeni</h2>
      <ul className="allergen-legend__list">
        {Object.entries(ALLERGENI).map(([key, label]) => (
          <li key={key}>
            <img src={allergenIcon(key)} alt="" width="14" height="14" />
            {label}
          </li>
        ))}
      </ul>
      <p className="allergen-legend__note">
        Hai un'allergia o un'intolleranza? Dillo al tuo cameriere prima di ordinare.
      </p>
    </section>
  )
}
