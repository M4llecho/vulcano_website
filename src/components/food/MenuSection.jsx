import MenuItem from './MenuItem'

// Una sezione del menu. Accetta direttamente `items` (menu La Cena) oppure
// `groups` con sottotitolo facoltativo (drink list: es. "Bourbon / Rye").
export default function MenuSection({ id, title, flatPrice, note, items, groups }) {
  const blocks = groups ?? [{ items }]

  return (
    <section id={id} className="menu-section" aria-labelledby={`${id}-title`}>
      <div className="menu-section__head">
        <h2 id={`${id}-title`} className="menu-section__title">{title}</h2>
        {flatPrice && <span className="menu-item__price">{flatPrice}</span>}
      </div>
      {note && <p className="menu-section__note">{note}</p>}
      {blocks.map((block, i) => (
        <div className="menu-section__group" key={block.title ?? i}>
          {block.title && <h3 className="menu-section__subtitle">{block.title}</h3>}
          <ul className="menu-section__list">
            {block.items.map((item) => (
              <MenuItem key={item.name} {...item} />
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
