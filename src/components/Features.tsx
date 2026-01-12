import { motion } from "framer-motion";

const items = [
  {
    title: "Performance First",
    desc: "Minimal JavaScript, fast load, and high Lighthouse scores.",
  },
  {
    title: "Scalable Architecture",
    desc: "Systems designed to grow without rewriting everything.",
  },
  {
    title: "Developer Experience",
    desc: "Clean code, clear structure, and predictable behavior.",
  },
];

export default function Features() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 } as any}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="grid gap-6 md:grid-cols-3"
    >
      {items.map((item) => (
        <div
          key={item.title}
          className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
        >
          <h3 className="text-xl font-semibold">{item.title}</h3>
          <p className="mt-2 text-slate-400">{item.desc}</p>
        </div>
      ))}
    </motion.div>
  );
}