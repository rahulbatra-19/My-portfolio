import socialLinks from "@/constants/socialConsts";

const Footer = () => {
  return (
    <div className="w-full py-8   mt-12 flex flex-col items-center  gap-4 ">
      <p className="text-dark font-light">
        Rahul Batra · AI + Full Stack Engineer © All rights reserved.
      </p>
      <div className="flex justify-center items-center gap-2">
        {socialLinks.map((link) => {
          return (
            <a
              href={link.link}
              target="_blank"
              key={link.link}
              className="flex justify-center items-center  rounded-lg p-2"
            >
              <link.icon size={24} className="text-dark" />
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default Footer;
