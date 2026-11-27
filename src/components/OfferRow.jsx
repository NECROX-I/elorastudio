import Icon, { dataIcon } from "./Icon";
import Link from "./Link";
import Media from "./Media";

// A service or solution as one tappable row: icon (or arch picture), title, one line, chevron.
export default function OfferRow({ item, base, picture = false }) {
  return (
    <li>
      <Link href={`${base}/${item.slug}`} className="orow">
        {picture ? (
          <Media arch className="orow__img" src={item.image} alt="" icon={item.icon} width={160} height={200} />
        ) : (
          <span className="orow__ico">
            <Icon name={dataIcon(item.icon)} size={22} />
          </span>
        )}
        <span className="orow__t">
          <strong>{item.title}</strong>
          <small>{item.blurb}</small>
        </span>
        <Icon name="chevronRight" size={20} className="orow__go" />
      </Link>
    </li>
  );
}
