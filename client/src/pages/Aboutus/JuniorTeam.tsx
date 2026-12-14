import { useRef, useState } from "react";
import bibisha from "../../assets/client/juniorTeam/bibisha.avif";
import devi from "../../assets/client/juniorTeam/devi.avif"
import martha from "../../assets/client/juniorTeam/martha.avif"
import prajwol from "../../assets/client/juniorTeam/prajwol.avif"
import rabi from "../../assets/client/juniorTeam/rabi.avif"
import ridam from "../../assets/client/juniorTeam/ridam.avif"
import sanju from "../../assets/client/juniorTeam/sanju.avif"
import shristi from "../../assets/client/juniorTeam/Shristi.avif"
import strip from "../../assets/client/juniorTeam/strip.avif"
import pranisha from "../../assets/client/juniorTeam/pranisha.avif"
import satyam from "../../assets/client/juniorTeam/satyam.avif"

import TeamCard, { type TeamMember } from "../../components/client/TeamCard";
// import male from "../../assets/client/Team/male.webp"


const JUNIOR_TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    img: bibisha,
    name: "Bibisha Paudel",
    // role: "",
    // bio: "Leads the Slippers2Sat-2 mission planning, cross-team coordination, project scheduling, and launch readiness activities.",
  },
  {
    id: "2",
    name: "Shristi Pandey",
    // role: "Satellite Research Fellow",
    img: shristi,
    // bio: "Leads the Camera (CAM) subsystem, overseeing payload development, onboard imaging, and mission data acquisition.",
  },
  {
    id: "3",
    img: devi,
    name: "Devi Majhi",
    // role: "Satellite Research Fellow",
    // bio: "Leads the Onboard Computer (OBC) subsystem, developing reliable flight software, command execution, and onboard data handling.",
  },
  {
    id: 4,
    img: sanju,
    name: "Sanju Chepang ",
    // role: "Satellite Research Fellow",
    // bio: "Leads the Antenna Integration and Testing (AIT) subsystem, ensuring seamless antenna deployment, RF integration, and communication readiness.",
  },
  {
    id: "5",
    name: "Ridam Bhandari ",
    // role: "Satellite Research Fellow",
    img: ridam,
    // bio: "Leads the Attitude Determination and Control System (ADCS) subsystem, enabling precise satellite orientation, stabilization, and pointing accuracy.",
  },
  {
    id: "6",
    img: satyam,
    name: "Satyam Subedi",
    // role: "Satellite Research Fellow",
    // bio: "Leads the Electrical Power System (EPS) and Electrical Power Distribution Module (EPDM), ensuring efficient power generation, storage, and distribution throughout the satellite.",
  },
  {
    id: "7",
    img: martha,
    name: "Martha Tamang",
    // role: "Satellite Research Fellow",
    // bio: "Leads the Communications (COM) and Digipeater subsystem, developing reliable telemetry, command links, and amateur radio communication capabilities.",
  },
  {
    id: "8",
    img: strip,
    name: "Strip Sharma",
    // role: "Satellite Research Fellow",
    // bio: "Leads the Communications (COM) and Digipeater subsystem, developing reliable telemetry, command links, and amateur radio communication capabilities.",
  },
  {
    id: "9",
    img: prajwol,
    name: "Prajwol Thapa",
    // role: "Satellite Research Fellow",
    // bio: "Leads the Communications (COM) and Digipeater subsystem, developing reliable telemetry, command links, and amateur radio communication capabilities.",
  },
  {
    id: "10",
    img: pranisha,
    name: "Pranisha Aryal",
    // role: "Satellite Research Fellow",
    // bio: "Leads the Communications (COM) and Digipeater subsystem, developing reliable telemetry, command links, and amateur radio communication capabilities.",
  },
  {
    id: "11",
    img: rabi,
    name: "Rabi Ryan Dhakal",
    role: "Assistant",
    // bio: "Leads the Electrical Power System (EPS) and Electrical Power Distribution Module (EPDM), ensuring efficient power generation, storage, and distribution throughout the satellite.",
  },
];

const JuniorTeam = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const dragOffsetRef = useRef(0); // source-of-truth for snap decision
  const total = JUNIOR_TEAM_MEMBERS.length;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    dragOffsetRef.current = 0;
    setIsTransitioning(false);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const delta = e.clientX - startXRef.current;
    dragOffsetRef.current = delta;
    setDragOffset(delta);
  };

  const onPointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsTransitioning(true);
    const delta = dragOffsetRef.current;
    if (delta > 60) prev();
    else if (delta < -60) next();
    setDragOffset(0);
    dragOffsetRef.current = 0;
  };

  const onPointerCancel = () => {
    // reset without snapping when browser takes over (e.g. native scroll)
    isDraggingRef.current = false;
    setIsTransitioning(true);
    setDragOffset(0);
    dragOffsetRef.current = 0;
  };

  return (
    <section className="w-full bg-[#ebe9e3] pt-30 md:pt-30 md:pb-30 pb-20 px-6 sm:px-8 lg:px-12 ">
      <div className="w-full max-w-[100rem] mx-auto">
        <div className="mb-8 sm:mb-10">
          <p className="text-[12px] uppercase tracking-[0.14em] text-black/45 mb-3">
            Meet the
          </p>
          <h1 className="text-[clamp(2rem,4vw,3.2rem)] text-[#C18374] leading-[1.1] text-[#1a1a18] playfairDisplayDiv">
            Junior Team Members
          </h1>
        </div>

        {/* ── Mobile Slider (< md) ── */}
        <div className="md:hidden">
          <div
            className="overflow-hidden cursor-grabactive:cursor-grabbing select-none -mx-2"
            style={{ touchAction: "pan-y" }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
          >
            <div
              className="flex "
              style={{
                transform: `translateX(calc(-${activeIndex * 100}% + ${dragOffset}px))`,
                transition: isTransitioning
                  ? "transform 0.5s cubic-bezier(0.22,1,0.36,1)"
                  : "none",
              }}
            >
              {JUNIOR_TEAM_MEMBERS.map((member) => (
                <div key={member.id} className="w-full flex-shrink-0 px-2">
                  <TeamCard member={member} />
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center  justify-between mt-6">
            {/* Prev */}
            <button
              onClick={prev}
              aria-label="Previous member"
              className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center hover:bg-black/[0.06] transition-colors"
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="w-4 h-4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10 3L5 8l5 5" />
              </svg>
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {JUNIOR_TEAM_MEMBERS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Go to member ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? "w-5 h-2 bg-black/70"
                      : "w-2 h-2 bg-black/25 hover:bg-black/40"
                  }`}
                />
              ))}
            </div>

            {/* Next */}
            <button
              onClick={next}
              aria-label="Next member"
              className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center hover:bg-black/[0.06] transition-colors"
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="w-4 h-4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 3l5 5-5 5" />
              </svg>
            </button>
          </div>
        </div>

        {/* ── Desktop / Tablet Grid (md+) ── */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {JUNIOR_TEAM_MEMBERS.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </div>

      <style>{`
        .clip-member-badge {
          clip-path: polygon(0 0, 78% 0, 100% 24%, 100% 100%, 23% 100%, 0 76%);
        }
      `}</style>
    </section>
  );
};

export default JuniorTeam;
