import { useState } from "react";

export function AdminSelectLanguage({ handleChangeLangauge }) {
  const [showLanguages, setShowLanguages] = useState(false);

  return (
    <div className="AdminSelectLanguage"
      onMouseEnter={() => setShowLanguages(true)}
      onMouseLeave={() => setShowLanguages(false)}
      onClick={() => setShowLanguages(!showLanguages)}
    >
      <i className="fa-solid fa-globe"></i>

      <div className={`languages ${showLanguages ? 'active' : ''}`}>
        <p onClick={() => handleChangeLangauge('en')}>En</p>
        <p onClick={() => handleChangeLangauge('ru')}>Ru</p>
      </div>
    </div>
  )
}