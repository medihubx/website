import Image from "next/image";
import { initials, type Director } from "@/content/leadership";
import { EditorialNote } from "./EditorialNote";

export function DirectorCard({ director }: { director: Director }) {
  const headingId = `director-${director.id}`;
  return (
    <article className="director" aria-labelledby={headingId}>
      <header className="director__header">
        {director.photo ? (
          <Image className="director__photo" src={director.photo.src} alt={director.photo.alt || director.name} width={72} height={72} />
        ) : (
          <span className="director__avatar" aria-hidden="true">
            {initials(director.name)}
          </span>
        )}
        <div>
          <h3 id={headingId}>{director.name}</h3>
          <p className="director__role">{director.role}, Medihubx Private Limited</p>
        </div>
      </header>
      <figure className="director__message">
        <blockquote>
          <p className="director__title">{director.messageTitle}</p>
          {director.message.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </blockquote>
        <figcaption className="visually-hidden">Message from {director.name}</figcaption>
      </figure>
      {!director.messageApproved && <EditorialNote>Draft message — awaiting approval by {director.name.split(" ")[0]}</EditorialNote>}
    </article>
  );
}
