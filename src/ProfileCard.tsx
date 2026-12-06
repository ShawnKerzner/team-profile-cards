interface ProfileCardProps {
    name: string;
    role: string;
    skills: string[];
    isAvailble: boolean;
}

export default function ProfileCard({name, role, skills, isAvailble }: ProfileCardProps) {
    return (
        <section>
            <h3>{name}</h3>
            <h4>{role}</h4>
            <ul>
                {skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                ))}
            </ul>
            {isAvailble && <p>Available</p>}
        </section>
    ) 
    
}