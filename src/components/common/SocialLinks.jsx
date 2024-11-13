import { forwardRef } from "react";
import { Link } from "react-router-dom";

const SocialLinks = forwardRef((_, ref) => (
  <ul ref={ref} className="absolute bottom-0 right-0 social-icon social-links">
    {["facebook-f", "twitter", "instagram", "youtube"].map((icon) => (
      <li key={icon}>
        <Link
          to="#"
          className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
        >
          <i className={`fa-brands fa-${icon}`} aria-hidden="true"></i>
        </Link>
      </li>
    ))}
  </ul>
));
export default SocialLinks ;