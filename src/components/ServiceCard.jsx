import Link from "./Link";
import Media from "./Media";

// A service (or solution) as a doorway: the picture cut into an arch, the title and one line under it. Used in the sideways rows.
export default function ServiceCard({ item, base = "/services" }) {
  return (
    <li className="svc">
      <Link href={`${base}/${item.slug}`}>
        <Media arch className="svc__img" src={item.image} alt="" icon={item.icon} width={600} height={800} />
        <h3>{item.title}</h3>
        <p>{item.blurb}</p>
      </Link>
    </li>
  );
}
