import ProfileCard from "./ProfileCard";

export default function App() {
  return (
    <main>
      <ProfileCard name="Shawn 1" role="Frontend Engineer" skills={["TypeScript, React"]} />
      <ProfileCard name="Shawn 2" role="Backend Engineer" skills={["Python, APIs"]} />
    </main>
  );
}