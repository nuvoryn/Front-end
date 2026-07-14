import { Marquee } from "@/components/ui/marquee";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  quote: string;
}

const DEFAULT_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Priya Nandakumar',
    role: 'Head of Operations, Brightfield Logistics',
    image: '/profile-priya.svg',
    quote: 'How long does it take to get started? We were fully connected within a week, and our team started seeing automated workflows running by day ten.',
  },
  {
    id: '2',
    name: 'Marcus Delaney',
    role: 'VP of Technology, Corvath Industries',
    image: '/profile-marcus.svg',
    quote: 'Can Nuvoryn integrate with our existing tools? It connected to our CRM and cloud storage without any custom development on our side.',
  },
  {
    id: '3',
    name: 'Elena Ruiz',
    role: 'Chief Information Security Officer, Halden Financial Group',
    image: '/profile-elena.svg',
    quote: 'Is our data secure on the platform? Security was our biggest concern going in, and their encryption and compliance setup put us at ease immediately.',
  },
  {
    id: '4',
    name: 'Tobias Achterberg',
    role: 'Director of Marketing, Ferro and Vance Manufacturing',
    image: '/profile-tobias.svg',
    quote: 'Do we need technical staff to manage it? Our marketing team runs most of the automations themselves now, no engineering support needed.',
  },
  {
    id: '5',
    name: 'Naomi Whitfield',
    role: 'Senior Analyst, Quorra Health Systems',
    image: '/profile-naiomi.svg',
    quote: 'What kind of results have other companies seen? We cut our reporting time by more than half in the first quarter alone.',
  },
];

interface TeamShowcaseProps {
  members?: TeamMember[];
  onHoverChange?: (member: TeamMember | null) => void;
}

export { DEFAULT_MEMBERS };

export default function TeamShowcase({ members = DEFAULT_MEMBERS, onHoverChange }: TeamShowcaseProps) {
  const handleEnter = (member: TeamMember) => {
    onHoverChange?.(member);
  };

  const handleLeave = () => {
    onHoverChange?.(null);
  };

  const cards = members.map((member) => (
    <MemberCard
      key={member.id}
      member={member}
      onMouseEnter={() => handleEnter(member)}
      onMouseLeave={handleLeave}
    />
  ));

  return (
    <div className="relative w-full">
      {/* Left/Right fade masks */}
      <div
        className="pointer-events-none absolute top-0 left-0 z-10 h-full w-24 md:w-40"
        style={{ background: 'linear-gradient(to right, #163832, transparent)' }}
      />
      <div
        className="pointer-events-none absolute top-0 right-0 z-10 h-full w-24 md:w-40"
        style={{ background: 'linear-gradient(to left, #163832, transparent)' }}
      />

      <Marquee className="[--gap:1.5rem] [--duration:35s]" pauseOnHover>
        {cards}
      </Marquee>
    </div>
  );
}

interface MemberCardProps {
  member: TeamMember;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

function MemberCard({ member, onMouseEnter, onMouseLeave }: MemberCardProps) {
  return (
    <div
      className="group flex w-56 shrink-0 flex-col cursor-pointer select-none"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)' }}
    >
      <div
        className="relative w-full overflow-hidden rounded-2xl"
        style={{ height: '22rem', background: '#235347' }}
      >
        <img
          src={member.image}
          alt={member.name}
          className="h-full w-full object-cover"
          style={{
            filter: 'grayscale(1) brightness(0.75)',
            transform: 'scale(1)',
            transition: 'filter 0.5s ease, transform 0.6s ease',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLImageElement).style.filter = 'grayscale(0) brightness(1.05)';
            (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.06)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLImageElement).style.filter = 'grayscale(1) brightness(0.75)';
            (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)';
          }}
        />

        {/* Bottom gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(5,31,32,0.85) 0%, rgba(5,31,32,0.1) 55%, transparent 100%)' }}
        />

        {/* Lime tint — appears on group hover */}
        <div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-400"
          style={{ background: 'rgba(163,230,53,0.07)' }}
        />

        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
          style={{ background: 'linear-gradient(90deg, #A3E635, #6EE7B7)' }}
        />

        {/* Bottom chip */}
        <div
          className="absolute bottom-0 w-full rounded-b-2xl p-3"
          style={{ background: 'rgba(5,31,32,0.82)', backdropFilter: 'blur(8px)' }}
        >
          <h3 className="font-semibold text-sm leading-tight text-white group-hover:text-[#A3E635] transition-colors duration-300">
            {member.name}
          </h3>
          <div className="flex items-center gap-1.5 mt-1">
            <span
              className="h-[2px] rounded-full flex-shrink-0 bg-[#A3E635] w-2 group-hover:w-4 transition-all duration-300"
            />
            <p className="text-[#8EB69B] text-[10px] uppercase tracking-[0.15em] font-semibold">
              {member.role}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
