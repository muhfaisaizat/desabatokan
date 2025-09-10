
import { CgEditUnmask } from "react-icons/cg";
const Velocity = () => {
    const items = ['Ayem', 'Tentrem', 'Mulyo', 'lan', 'Tinoto', 'Ayem', 'Tentrem', 'Mulyo', 'lan', 'Tinoto','Ayem', 'Tentrem', 'Mulyo', 'lan', 'Tinoto'];
  return (
    <div className="w-full overflow-hidden bg-black py-4">
      <div
        className="flex gap-6 text-white text-2xl font-semibold whitespace-nowrap animate-slide w-full"
        style={{
          animation: 'scroll 20s linear infinite',
          display: 'inline-flex',
          width: 'max-content',
        }}
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-6">
            <p>{item}</p>
            <CgEditUnmask size={18} color="#ffd700" />
          </span>
        ))}
      </div>

      {/* Tambahkan animasi manual ke style global */}
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-20%); }
          }
        `}
      </style>
    </div>
  )
}

export default Velocity
