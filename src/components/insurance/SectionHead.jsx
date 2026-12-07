export default function SectionHead({ title, text }) {
  return (
    <div className="sec-head">
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
