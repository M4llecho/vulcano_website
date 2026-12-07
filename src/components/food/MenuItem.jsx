import { ALLERGENI, allergenIcon } from '../../data/allergeni'

export default function MenuItem({ name, desc, price, allergens = [] }) {
  return (
    <li className="menu-item">
      <div className="menu-item__main">
        <p className="menu-item__name">
          {name}
          {allergens.length > 0 && (
            <span className="menu-item__allergens">
              {allergens.map((key) => (
                <img
                  key={key}
                  src={allergenIcon(key)}
                  alt={ALLERGENI[key]}
                  title={ALLERGENI[key]}
                  width="13"
                  height="13"
                />
              ))}
            </span>
          )}
        </p>
        {desc && <p className="menu-item__desc">{desc}</p>}
      </div>
      {price && <span className="menu-item__price">{price}</span>}
    </li>
  )
}
