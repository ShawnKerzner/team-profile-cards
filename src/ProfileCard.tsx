interface ProfileCardProps {
    name: string;
    role: string;
    skills: string[];
}

export default function ProfileCard({name, role, skills }: ProfileCardProps) {
    return (
        <section>
            <h3>{name}</h3>
            <h4>{role}</h4>
            <ul>
                {skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                ))}
            </ul>
        </section>
    ) 
    
}