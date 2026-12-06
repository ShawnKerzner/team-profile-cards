import ProfileCard from "./ProfileCard";

interface TeamMember {
  id: number;
  name: string;
  role: string;
  skills: string[];
  isAvailable: boolean;
}

const team: TeamMember[] = [
  {id: 1, name: "Shawn 1", role: "Full Stack Engineer", skills: ["TypeScript", "React", "Python"], isAvailable: true},
  {id: 2, name: "Shawn 2", role: "Frontend Engineer", skills: ["TypeScript", "React", "Framer"], isAvailable: false},
  {id: 3, name: "Shawn 3", role: "Backend Engineer", skills: ["TypeScript", "Node.js", "Python", "APIs"], isAvailable: false},
  {id: 4, name: "Shawn 4", role: "Claude Guy", skills: ["Vibecoding", "Prompting", "Long Breaks"], isAvailable: true},


]

export default function App() {
  return (
    <main>
      
        {team.map((member) => (
          <ProfileCard key={member.id} name={member.name} role={member.role} skills={member.skills} isAvailble={member.isAvailable} />
        ))}
    </main>
  );
}