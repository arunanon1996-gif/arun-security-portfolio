import { motion } from "framer-motion";
interface ValueCardProps {
  value: string;
  label: string;
}

export default function ValueCard({
  value,
  label,
}: ValueCardProps) {
  return (
    <motion.div
  animate={{
    y: [0, -10, 0],
  }}
  transition={{
    duration: 5,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  whileHover={{
    scale: 1.05,
  }}
  className="
  bg-white
  rounded-3xl
  p-8
  shadow-xl
  border
  border-slate-100
  "
>
      <div className="text-5xl font-bold text-blue-600">
        {value}
      </div>

      <div
        className="
        mt-3
        text-slate-600
        text-lg
        "
      >
        {label}
      </div>
    </motion.div>
  );
}