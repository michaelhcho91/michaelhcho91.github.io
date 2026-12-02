import Logo from "./Logo";
import IconLabel from "./IconLabel";

type ExtraType = {
  name: string;
  school: string;
  logo: string;
  duration: string;
  position: string;
  link: string;
  keyPoints: string[];
};

const Extra = ({ item }: { item: ExtraType }) => {
  const { name, school, logo, duration, position, link, keyPoints } = item;

  return (
    <li className="extra item">
      <Logo logo={logo} alt={name} link={link} />

      <div className="details">
        <IconLabel icon="user" label={position} mark />
        <IconLabel icon="users" label={name} />
        <IconLabel icon="university" label={school} />
        <IconLabel icon="calendar" label={duration} />
      </div>

      <ul className="key-points">
        {keyPoints.map((point, idx) => {
          return <li key={idx + point[idx]}>{point}</li>;
        })}
      </ul>
    </li>
  );
};

export default Extra;
