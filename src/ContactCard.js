// ContactCard.jsx
import React from "react";

const ContactCard = () => {
  const contacts = [
    {
      label: "Email",
      value: "nanthueswaran@gmail.com",
      bg: "bg-blue-900",
      iconColor: "text-blue-400",
      link: "mailto:nanthueswaran@gmail.com",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      label: "Phone",
      value: "+94 762704210",
      bg: "bg-green-900",
      iconColor: "text-green-400",
      link: "tel:+94762704210",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      ),
    },
    {
      label: "Location",
      value: "Neethirasa road, Kokuvil west, Kokuvil",
      bg: "bg-red-900",
      iconColor: "text-red-400",
      link: null,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/nanthaluxsan",
      bg: "bg-blue-700",
      iconColor: "text-blue-300",
      link: "https://www.linkedin.com/in/nanthaluxsan",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M19 0h-14C2.24 0 0 2.24 0 5v14c0 
          2.76 2.24 5 5 5h14c2.76 0 5-2.24 
          5-5V5c0-2.76-2.24-5-5-5zm-11 
          19H5V9h3v10zm-1.5-11.27c-.96 
          0-1.73-.78-1.73-1.73s.78-1.73 
          1.73-1.73c.96 0 1.73.78 
          1.73 1.73s-.77 1.73-1.73 
          1.73zM20 19h-3v-5.6c0-1.34-.03-3.07-1.87-3.07-1.87 
          0-2.16 1.46-2.16 2.97V19h-3V9h2.88v1.37h.04c.4-.76 
          1.38-1.56 2.84-1.56 3.04 0 3.6 
          2 3.6 4.6V19z" />
        </svg>
      ),
    },
    {
      label: "GitHub",
      value: "github.com/nanthaluxsan",
      bg: "bg-gray-900",
      iconColor: "text-gray-300",
      link: "https://github.com/nanthaluxsan",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 .5C5.73.5.5 5.73.5 12c0 
          5.08 3.29 9.39 7.86 10.92.58.1.79-.25.79-.56 
          0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-.1-.7.41-.68.41-.68 
          .78.06 1.2.8 1.2.8.68 1.19 1.78.85 2.22.65.07-.5.27-.85.49-1.05C6.58 
          17.42 3.9 16.43 3.9 12c0-1.26.45-2.29 1.2-3.1-.12-.3-.52-1.52.11-3.17 
          0 0 .97-.31 3.18 1.18a10.9 10.9 0 0 1 2.9-.39c.98 
          0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.64 1.65.24 
          2.87.12 3.17.75.81 1.2 1.84 1.2 3.1 0 4.43-2.69 
          5.41-5.25 5.69.28.24.54.73.54 1.48 0 
          1.07-.01 1.93-.01 2.2 0 .31.21.67.8.56A10.98 10.98 
          0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white min-h-screen pt-20 px-6">
      <div className="w-full max-w-4xl mx-auto pt-20">
        <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text mb-4">
          Let's Connect
        </h1>
        <p className="text-center text-gray-400 text-xl mb-12">
          Choose your preferred way to reach out
        </p>

        <div className="flex justify-center w-full">
          <div className="bg-gray-800 p-8 rounded-3xl shadow-xl w-full md:w-1/2 space-y-8">
            <h2 className="text-2xl font-bold mb-8">Contact Information</h2>

            {contacts.map((contact, idx) => (
              <a
                key={idx}
                href={contact.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div
                  className={`${contact.bg} p-4 rounded-xl transform transition-transform duration-300 group-hover:translate-y-2`}
                >
                  {React.cloneElement(contact.icon, {
                    className: `${contact.icon.props.className} ${contact.iconColor}`,
                  })}
                </div>

                <div>
                  <p className="text-gray-400">{contact.label}</p>
                  <p className="hover:underline">{contact.value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactCard;
