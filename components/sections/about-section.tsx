const FACTS = [
  { label: 'Residences', value: '172' },
  { label: 'Towers', value: '24 & 18 levels' },
  { label: 'Completion', value: 'Q4 2028' },
  { label: 'Site', value: '1.4 ha waterfront' },
]

const FEATURES = [
  {
    title: 'Glass that frames the water',
    body: 'Every residence has floor-to-ceiling glazing and a deep balcony, set at a slight angle so both towers look past each other to the bay.',
  },
  {
    title: 'A garden on the podium',
    body: 'A landscaped podium links the two towers with a lap pool, reading lawns and shaded walks, all above street level.',
  },
  {
    title: 'Two sky penthouses per tower',
    body: 'The top two levels of each tower hold full-width penthouses with private terraces of up to 64 m².',
  },
]

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t bg-background px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.1fr_1fr] md:gap-20">
        <div>
          <p className="text-xs tracking-[0.28em] text-primary uppercase">About the project</p>
          <h2 id="about-title" className="mt-4 font-serif text-5xl leading-[1] text-balance text-foreground md:text-6xl">
            Harbour living, held between two towers.
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-pretty text-muted-foreground">
            Vela Residences rises on the last waterfront parcel at Marina Point. Two slender towers share a garden podium, so every home
            opens to light, water and air, with the city ten minutes away.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t pt-8">
            {FACTS.map((f) => (
              <div key={f.label}>
                <dt className="text-xs tracking-[0.18em] text-muted-foreground uppercase">{f.label}</dt>
                <dd className="mt-1 font-serif text-3xl text-foreground">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ul className="flex flex-col">
          {FEATURES.map((f) => (
            <li key={f.title} className="border-t py-8 first:border-t-0 first:pt-0 md:first:pt-2">
              <h3 className="font-serif text-2xl text-foreground">{f.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{f.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
