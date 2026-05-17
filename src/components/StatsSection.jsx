function StatsSection() {

  const stats = [
    {
      title: 'Total Mentions',
      value: '12.4M'
    },

    {
      title: 'AI Engagement',
      value: '89%'
    },

    {
      title: 'Fandom Growth',
      value: '+21%'
    },

    {
      title: 'Global Rank',
      value: '#1'
    }
  ]

  return (
    <section className="stats-section">

      {stats.map((item, index) => (

        <div className="card" key={index}>

          <h3>{item.title}</h3>

          <h2>{item.value}</h2>

        </div>

      ))}

    </section>
  )
}

export default StatsSection