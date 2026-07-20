import React from "react";

const ImageCard = ({ image, name, role, link }) => {
  return (
    <div className="h-full flex flex-col bg-white rounded-2xl px-3 py-5 sm:px-6 sm:py-8 text-center w-[150px] sm:w-[280px] shadow-[0_8px_30px_rgba(0,0,0,0.08)]
                    transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(0,0,0,0.15)]">

      {/* Profile Image */}
      <div className="flex justify-center mb-2 sm:mb-4">
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-14 h-14 sm:w-20 sm:h-20 rounded-full object-cover border border-gray-200"
          />
        ) : (
          <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200 text-gray-400">
            <svg className="w-7 h-7 sm:w-10 sm:h-10" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
          </div>
        )}
      </div>

      {/* Name */}
      <h3 className="text-sm sm:text-base font-semibold text-gray-900">
        {name}
      </h3>

      {/* Role */}
      {Array.isArray(role) ? (
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          {role.map((line, i) => (
            <span key={i} className="block">{line}</span>
          ))}
        </p>
      ) : (
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          {role}
        </p>
      )}

      {/* Profile Link */}
      <div className="flex justify-center mt-auto pt-2 sm:pt-4">
        <a
          href={link || "https://linkedin.com"}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-50 border border-gray-200 text-gray-400 hover:text-[#0A66C2] hover:bg-[#0A66C2]/10 hover:border-[#0A66C2]/20 transition-all duration-300 shadow-sm"
          title="LinkedIn Profile"
        >
          <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
          </svg>
        </a>
      </div>
    </div>
  );
};

export default ImageCard;
