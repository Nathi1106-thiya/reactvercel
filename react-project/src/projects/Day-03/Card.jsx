const Card = ({ title, children }) => {
  return (
    <div className="rounded-xl border border-slate-300 dark:border-white/20 bg-white/90 dark:bg-white/10 text-slate-900 dark:text-white p-4 shadow-md backdrop-blur-md">
      <h2 className="text-xl font-bold">{title}</h2>
      {children}
    </div>
  )
}

export default Card
